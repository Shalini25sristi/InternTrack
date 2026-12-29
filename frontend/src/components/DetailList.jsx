// Shows a list of labels and values, such as "Location" and "Pune".
function DetailList({ items }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-soft">{item.label}</dt>
          <dd className="text-xl font-medium">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default DetailList
