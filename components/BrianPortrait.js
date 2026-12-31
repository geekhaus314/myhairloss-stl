export default function BrianPortrait({ priority = false }) {
  return (
    <figure className="portrait">
      <span
        hidden
        dangerouslySetInnerHTML={{
          __html:
            '<!-- MEDIA_SOURCE: /images/about-brian.jpg | LICENSE: client-owned photograph | CREATOR: Brian Ivie Hair & Extensions -->',
        }}
      />
      <img
        src="/images/about-brian.jpg"
        alt="Brian Ivie, hair restoration specialist at Brian Ivie Hair & Extensions"
        width={1254}
        height={1254}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
      />
      <figcaption className="portrait-caption data">Brian Ivie · Private studio, St. Louis Galleria</figcaption>
    </figure>
  )
}
