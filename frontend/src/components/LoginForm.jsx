import Field from './Field'

// Shared by the student and mentor login pages. "fields" decides which inputs are shown.
function LoginForm({ fields, buttonLabel, onLogIn }) {
  function handleSubmit(event) {
    event.preventDefault()
    const details = Object.fromEntries(new FormData(event.target))
    // The password is dropped here, so it is never saved.
    delete details.password
    onLogIn(details)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="rounded-xl bg-berth px-5 py-4">
        This is a demo login, so any password works. Do not use a real one. Your other details stay in this browser.
      </p>
      {fields.map((field) => (
        <Field key={field.name} required {...field} />
      ))}
      <button
        type="submit"
        className="w-full cursor-pointer rounded-full bg-carriage px-7 pt-4 pb-3.5 text-xl font-medium text-white transition-colors hover:bg-carriage-light"
      >
        {buttonLabel}
      </button>
    </form>
  )
}

export default LoginForm
