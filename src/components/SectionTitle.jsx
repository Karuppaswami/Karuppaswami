export default function SectionTitle({ title }) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
        <span className="border-l-4 border-azure-600 pl-4">{title}</span>
      </h2>
    </div>
  )
}
