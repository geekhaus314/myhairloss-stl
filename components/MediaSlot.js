export default function MediaSlot({ name }) {
  return (
    <span
      hidden
      dangerouslySetInnerHTML={{ __html: `<!-- MEDIA_SLOT: ${name} -->` }}
    />
  )
}
