import PostCard from './PostCard'

export default function RelatedPosts({ posts }) {
  if (!posts || posts.length === 0) return null

  return (
    <section style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-line)' }}>
      <h2>Related Articles</h2>
      <div>
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  )
}
