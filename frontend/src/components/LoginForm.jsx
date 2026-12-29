import { useState } from 'react'

const inputStyle = 'mt-1 block w-full rounded-md border-2 border-ink/50 bg-white px-4 pt-3 pb-2 text-lg'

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
          <label htmlFor={field.name} className="font-bold">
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
            <p id={`${field.name}-hint`} className="mt-1">
              {field.hint}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="w-full cursor-pointer rounded-md bg-ink px-6 pt-4 pb-3 text-lg font-bold text-white hover:bg-coach">
        {buttonLabel}
      </button>
      <div role="status">{message && <p className="border-l-6 border-board bg-platform px-4 py-3 leading-relaxed">{message}</p>}</div>
    </form>
  )
}

export default LoginForm
