import { Link } from 'react-router-dom'
import ButtonLink from './ButtonLink'

// "image" and "action" are optional. An action looks like { label, to, isButton }.
// "children" lets a page add extra content inside the card.
// "isWide" puts the image beside the text on larger screens.
function Card({ title, description, image, action, isWide, children }) {
  return (
    <article className={`h-full ${isWide ? 'grid items-center gap-x-8 gap-y-5 sm:grid-cols-[3fr_2fr]' : 'flex flex-col'}`}>
      {image && <img src={image} alt="" className="aspect-10/7 w-full rounded-2xl" />}
      <div className={`flex flex-1 flex-col items-start ${image && !isWide ? 'pt-6' : ''}`}>
        <h3 className="text-2xl sm:text-3xl">{title}</h3>
        <p className="mt-2 max-w-xl">{description}</p>
        {children && <div className="mt-6 w-full">{children}</div>}
        {action && !action.isButton && (
          <Link to={action.to} className="mt-3 py-1 text-leaf underline decoration-1 underline-offset-6 hover:text-carriage">
            {action.label}
          </Link>
        )}
        {action?.isButton && (
          <div className="mt-auto pt-7">
            <ButtonLink to={action.to}>
              {action.label}
              <span className="sr-only">: {title}</span>
            </ButtonLink>
          </div>
        )}
      </div>
    </article>
  )
}

export default Card
