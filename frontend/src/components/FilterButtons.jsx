// A row of buttons where one is always selected.
function FilterButtons({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`cursor-pointer rounded-full px-5 pt-2 pb-1.5 transition-colors ${
            value === option ? 'bg-carriage text-white' : 'bg-white outline -outline-offset-1 outline-berth-deep hover:bg-berth-deep'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
