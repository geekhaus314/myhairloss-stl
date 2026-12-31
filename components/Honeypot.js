export default function Honeypot({ id, value, onChange }) {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor={id}>Company website</label>
      <input
        id={id}
        name="company_website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
    </div>
  )
}
