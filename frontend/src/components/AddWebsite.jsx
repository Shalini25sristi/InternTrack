import Button from './Button'
import Field from './Field'

// Lets a student add any website that is missing from the directory.
function AddWebsite({ onAdd }) {
  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.target)
    onAdd(form.get('websiteName').trim(), form.get('websiteLink').trim())
    event.target.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="mt-14 rounded-2xl bg-berth p-6 sm:p-9">
      <h2 className="text-3xl text-carriage">Is a website missing?</h2>
      <p className="mt-2 mb-6">Add any website, such as a company’s careers page or your college placement portal.</p>
      <div className="grid items-end gap-5 md:grid-cols-[1fr_2fr_auto]">
        <Field name="websiteName" label="Name" required pattern=".*\S.*" title="Type the website's name" maxLength={40} />
        <Field
          name="websiteLink"
          label="Link"
          type="url"
          required
          pattern="https?://.+"
          title="A link that starts with http:// or https://"
          placeholder="https://"
        />
        <div className="grid md:pb-1.5">
          <Button type="submit">Add website</Button>
        </div>
      </div>
    </form>
  )
}

export default AddWebsite
