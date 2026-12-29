// Shows a list of labels and values, such as "Location" and "Pune".
function DetailList({ items }) {
  return (
    <dl className="grid gap-x-8 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="border-b-2 border-platform py-3">
          <dt>{item.label}</dt>
          <dd className="text-lg font-bold">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default DetailList
