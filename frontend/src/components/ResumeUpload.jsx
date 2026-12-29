// The box where a student chooses or drops a resume.
function ResumeUpload({ onFile, isReading, error }) {
  function handleChange(event) {
    const [file] = event.target.files
    // Clearing the box lets the same file be chosen again after an error.
    event.target.value = ''
    if (file) onFile(file)
  }

  return (
    <div>
      <h2 className="text-3xl text-carriage sm:text-4xl">Find internships that suit your resume</h2>
      <p className="mt-3 mb-7 max-w-2xl text-xl">InternTrack finds your skills, then compares them with every live internship.</p>
      {/* The real file box covers the whole area, so both clicking and dropping a file work. */}
      <div className="relative rounded-2xl border-2 border-dashed border-carriage bg-berth px-6 py-14 text-center transition-colors has-hover:bg-berth-deep has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-carriage">
        <input
          type="file"
          accept=".pdf,.docx,.txt"
          aria-label="Choose your resume"
          aria-describedby="resume-privacy"
          disabled={isReading}
          onChange={handleChange}
          className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-wait"
        />
        <p className="font-display text-3xl text-carriage">{isReading ? 'Reading your resume' : 'Choose or drop your resume'}</p>
        <p className="mt-2">PDF, Word (.docx) or text file, up to 10 MB</p>
      </div>
      <p role="alert" className="mt-5 font-medium text-[#a3142e] empty:hidden">
        {error}
      </p>
      <p id="resume-privacy" className="mt-5 max-w-2xl text-soft">
        Your resume is read on this device and is never uploaded. InternTrack keeps only the file name, your skills, and whether it mentions a degree,
        diploma or ITI.
      </p>
    </div>
  )
}

export default ResumeUpload
