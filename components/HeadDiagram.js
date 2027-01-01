export default function HeadDiagram({ region }) {
  return (
    <svg className="head-diagram" viewBox="0 0 220 260" role="img" aria-label="Head outline with the selected area marked">
      <path
        d="M110 28c-38 0-62 30-62 68 0 22 8 40 18 54 6 8 8 18 8 28v18h72v-18c0-10 2-20 8-28 10-14 18-32 18-54 0-38-24-68-62-68z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M78 214h64" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        className={region === 'hairline' || region === 'all' ? 'region is-on' : 'region'}
        d="M62 78c16-22 80-22 96 0"
        fill="none"
        strokeWidth="6"
      />
      <ellipse
        className={region === 'crown' || region === 'all' || region === 'transplant' ? 'region is-on' : 'region'}
        cx="110"
        cy="78"
        rx="28"
        ry="18"
      />
      <path
        className={region === 'length' ? 'region is-on' : 'region'}
        d="M52 120c-8 28-6 58 8 78M168 120c8 28 6 58-8 78"
        fill="none"
        strokeWidth="6"
      />
    </svg>
  )
}
