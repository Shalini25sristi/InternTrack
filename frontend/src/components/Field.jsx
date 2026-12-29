// One labelled input. Extra props such as "required" are passed to the input.
function Field({ name, label, hint, ...inputProps }) {
  return (
    <div>
      <label htmlFor={name} className="text-xl font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className="mt-2 block w-full rounded-xl border border-soft bg-white px-4 pt-3.5 pb-3 text-xl"
        {...inputProps}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-soft">
          {hint}
        </p>
      )}
    </div>
  )
}

export default Field
