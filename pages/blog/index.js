import { useMemo, useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import PostCard from '../../components/blog/PostCard'
import { getAllPosts, getAllCategories } from '../../lib/posts'
import { generateWebsiteSchema, SITE_URL, SITE_DESCRIPTION, DEFAULT_OG_IMAGE } from '../../lib/seo'

export async function getStaticProps() {
  const posts = getAllPosts()
  const categories = getAllCategories()

  return { props: { posts, categories } }
}

export default function BlogIndex({ posts, categories }) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const queryCategory = typeof router.query.category === 'string' ? router.query.category : 'all'
  const selectedCategory = activeCategory !== 'all' ? activeCategory : queryCategory

  const filteredPosts = useMemo(() => posts.filter((post) => {
    const matchesSearch =
      search === '' ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description?.toLowerCase().includes(search.toLowerCase()) ||
      post.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase()))

    const matchesCategory =
      selectedCategory === 'all' || post.category === selectedCategory

    return matchesSearch && matchesCategory
  }), [posts, search, selectedCategory])

  const chooseCategory = (category) => {
    setActiveCategory(category)
    const nextQuery = category === 'all' ? {} : { category }
    router.replace({ pathname: '/blog', query: nextQuery }, undefined, { shallow: true })
  }

  return (
    <Layout>
      <Head>
        <title>Hair Loss Blog | Research &amp; Treatment Guides | Brian Ivie Hair &amp; Extensions</title>
        <meta name="description" content="Evidence-based hair loss education, treatment guides, and clinical research by Brian Ivie. Covers DHT, finasteride, minoxidil, PRP, hair transplants, and more." />
        <meta property="og:title" content="Hair Loss Blog | Brian Ivie Hair & Extensions" />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/blog`} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hair Loss Blog | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Evidence-based hair loss education and treatment guides." />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
        <link rel="canonical" href={`${SITE_URL}/blog`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateWebsiteSchema()) }}
        />
      </Head>

      <main>
        <section className="page-intro">
          <div className="wrap">
            <h1>Hair Loss Research &amp; Guides</h1>
            <p>
              Evidence-based education on hair loss causes, treatments, and the latest research.
              Every article cites clinical sources.
            </p>
          </div>
        </section>

        <section className="section-tight">
          <div className="wrap">
            <div className="field" style={{ maxWidth: '24rem', marginBottom: '1.25rem' }}>
              <label htmlFor="blog-search">Search articles</label>
              <input
                id="blog-search"
                className="search-input"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => chooseCategory('all')}
              >
                All ({posts.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  className="filter-chip"
                  aria-pressed={selectedCategory === cat.name}
                  onClick={() => chooseCategory(cat.name)}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>

            {filteredPosts.length === 0 ? (
              <p className="lede">No articles found matching your search.</p>
            ) : (
              <div>
                {filteredPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </Layout>
  )
}
