import { buttonClass } from './buttonClass'

// "tone" is "dark" or "outline".
function Button({ tone, type = 'button', ...props }) {
  return <button type={type} className={buttonClass(tone)} {...props} />
}

export default Button
