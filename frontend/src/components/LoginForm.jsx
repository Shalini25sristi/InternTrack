import { useState } from 'react'

const inputStyle = 'mt-2 block w-full rounded-xl border border-soft bg-white px-4 pt-3.5 pb-3 text-xl'

// Shared by the student and mentor login pages. "fields" decides which inputs are shown.
function LoginForm({ fields, buttonLabel, notReadyMessage }) {
  const [message, setMessage] = useState(null)

  // Nothing is sent or saved yet. The backend login comes in a later week.
  function handleSubmit(event) {
    event.preventDefault()
    event.target.reset()
    setMessage(notReadyMessage)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="text-xl font-medium">
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            aria-describedby={field.hint && `${field.name}-hint`}
            required
            className={inputStyle}
          />
          {field.hint && (
            <p id={`${field.name}-hint`} className="mt-2 text-soft">
              {field.hint}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="w-full cursor-pointer rounded-full bg-carriage px-7 pt-4 pb-3.5 text-xl font-medium text-white transition-colors hover:bg-carriage-light">
        {buttonLabel}
      </button>
      <div role="status">{message && <p className="rounded-xl bg-berth px-5 py-4">{message}</p>}</div>
    </form>
  )
}

export default LoginForm
