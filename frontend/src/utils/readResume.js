// Reads the words in a resume. This happens inside the browser, so the file is never sent anywhere.
// The PDF and Word readers are large, so each one is loaded only when it is needed.
const maxSize = 10 * 1024 * 1024

async function readPdf(data) {
  const [pdfjs, worker] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.min.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
  ])
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default

  const loading = pdfjs.getDocument({ data })
  try {
    const pdf = await loading.promise
    const pages = []
    // Nobody needs more than 10 pages of a resume, and it keeps very large files quick.
    for (let number = 1; number <= Math.min(pdf.numPages, 10); number += 1) {
      const page = await pdf.getPage(number)
      const { items } = await page.getTextContent()
      pages.push(items.map((item) => item.str + (item.hasEOL ? '\n' : '')).join(''))
    }
    return pages.join('\n')
  } finally {
    loading.destroy()
  }
}

async function readWord(arrayBuffer) {
  const { default: mammoth } = await import('mammoth')
  const { value } = await mammoth.extractRawText({ arrayBuffer })
  return value
}

export async function readResume(file) {
  const type = file.name.split('.').pop().toLowerCase()
  if (!['pdf', 'docx', 'txt'].includes(type)) throw new Error('Choose a PDF, Word (.docx) or text file.')
  if (file.size > maxSize) throw new Error('This file is larger than 10 MB. Choose a smaller one.')

  let text
  try {
    if (type === 'txt') text = await file.text()
    else text = await (type === 'pdf' ? readPdf : readWord)(await file.arrayBuffer())
  } catch {
    throw new Error('This file could not be opened. It may be damaged or locked with a password.')
  }

  if (text.replace(/\s/g, '').length < 50) {
    throw new Error('No words were found in this file. It may be a scanned picture. Save your resume as a PDF from Word or Google Docs.')
  }
  return text
}
