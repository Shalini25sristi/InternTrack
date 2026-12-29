import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

function NotFound() {
  return (
    <>
      <title>Page not found | InternTrack</title>
      <PageHeader title="Page not found">
        This address does not match any page.{' '}
        <Link to="/" className="font-bold underline underline-offset-4">
          Go to the home page
        </Link>
      </PageHeader>
    </>
  )
}

export default NotFound
