import { Link } from 'react-router-dom'

// "image" and "action" are optional. An action looks like { label, to }.
// "children" lets a page add extra content inside the card.
function Card({ title, description, image, action, children }) {
  return (
    <article className="flex h-full flex-col border-t-6 border-coach bg-white">
      {image && <img src={image} alt="" className="aspect-2/1 w-full object-cover" />}
      <div className="flex flex-1 flex-col items-start pt-5">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="mt-2 leading-relaxed">{description}</p>
        {children && <div className="mt-5 w-full">{children}</div>}
        {action && (
          <Link
            to={action.to}
            className="mt-4 inline-block py-2 font-bold text-coach underline decoration-2 underline-offset-4 hover:text-ink"
          >
            {action.label}
          </Link>
        )}
      </div>
    </article>
  )
}

export default Card
