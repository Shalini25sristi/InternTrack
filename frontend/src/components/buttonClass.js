const styles = {
  dark: 'border-carriage bg-carriage text-white hover:bg-carriage-light',
  outline: 'border-carriage text-carriage hover:bg-berth',
  soft: 'border-berth-deep bg-berth text-carriage hover:bg-berth-deep',
}

// Buttons and links to other websites share this, so they all look the same.
export function buttonClass(tone = 'dark') {
  return `inline-block cursor-pointer rounded-full border px-6 pt-2.5 pb-2 text-center font-medium transition-colors disabled:cursor-wait disabled:opacity-70 ${styles[tone]}`
}
