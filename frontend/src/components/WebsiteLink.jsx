// The name and link of one internship website. It opens in a new tab.
// Websites with their own search open with the student's role already filled in.
function WebsiteLink({ website, role }) {
  const searchLabel = role ? `Search for ${role}` : 'Search internships'

  return (
    <a
      href={website.search ? website.search(role || 'internship') : website.page}
      target="_blank"
      rel="noreferrer"
      className="group block min-w-0 wrap-anywhere"
    >
      <span className="block font-display text-2xl text-carriage">{website.name}</span>
      <span className="mt-1 block leading-snug">{website.about}</span>
      <span className="mt-1.5 block text-leaf underline decoration-1 underline-offset-6 group-hover:text-carriage">
        {website.search ? searchLabel : 'Open website'}
        <span className="sr-only"> on {website.name}, opens in a new tab</span>
      </span>
    </a>
  )
}

export default WebsiteLink
