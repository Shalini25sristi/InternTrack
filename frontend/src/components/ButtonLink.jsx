import { Link } from 'react-router-dom'

const styles = {
  dark: 'bg-carriage text-white hover:bg-carriage-light',
  light: 'bg-white text-carriage outline outline-carriage hover:bg-berth-deep',
  brass: 'bg-brass text-ink hover:bg-white',
}

// A link that looks like a button. "tone" is "dark", "light" or "brass".
function ButtonLink({ to, tone = 'dark', children }) {
  return (
    <Link to={to} className={`inline-block rounded-full px-7 pt-3 pb-2.5 font-medium transition-colors ${styles[tone]}`}>
      {children}
    </Link>
  )
}

export default ButtonLink
