export default function BulbRail({ litCount, total }) {
  return (
    <div className="bulb-rail" aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={index < litCount ? 'bulb is-lit' : 'bulb'} />
      ))}
    </div>
  )
}
