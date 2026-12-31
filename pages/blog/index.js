import { useEffect, useMemo, useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import PostCard from '../../components/blog/PostCard'
import ScrollSpy from '../../components/ScrollSpy'
import { getAllPosts, getAllCategories } from '../../lib/posts'
import { generateWebsiteSchema, SITE_URL, SITE_DESCRIPTION } from '../../lib/seo'

export async function getStaticProps() {
  const posts = getAllPosts()
  const categories = getAllCategories()

  return { props: { posts, categories } }
}

const BLOG_SECTIONS = [
  { id: 'filters', label: 'Filters' },
  { id: 'articles', label: 'Articles' },
]

export default function BlogIndex({ posts, categories }) {
  const router = useRouter()
  const queryCategory = typeof router.query.category === 'string' ? router.query.category : 'all'
  const querySearch = typeof router.query.q === 'string' ? router.query.q : ''
  const [search, setSearch] = useState(querySearch)

  useEffect(() => {
    setSearch(querySearch)
  }, [querySearch])

  const selectedCategory = categories.some((cat) => cat.name === queryCategory) ? queryCategory : 'all'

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

  const syncQuery = (category, nextSearch) => {
    const nextQuery = {}
    if (category !== 'all') nextQuery.category = category
    if (nextSearch) nextQuery.q = nextSearch
    router.replace({ pathname: '/blog', query: nextQuery }, undefined, { shallow: true })
  }

  const chooseCategory = (category) => {
    syncQuery(category, search)
  }

  const onSearch = (value) => {
    setSearch(value)
    syncQuery(selectedCategory, value)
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
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hair Loss Blog | Brian Ivie Hair & Extensions" />
        <meta name="twitter:description" content="Evidence-based hair loss education and treatment guides." />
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

        <div className="wrap page-shell section-tight">
          <ScrollSpy items={BLOG_SECTIONS} />
          <div>
            <section id="filters">
              <div className="field" style={{ maxWidth: '24rem', marginBottom: '1.25rem' }}>
                <label htmlFor="blog-search">Search articles</label>
                <input
                  id="blog-search"
                  className="search-input"
                  type="search"
                  value={search}
                  onChange={(e) => onSearch(e.target.value)}
                />
              </div>

              <div className="filter-row">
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
            </section>

            <section id="articles">
              <h2>Articles</h2>
              <p className="data" aria-live="polite">
                {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
              </p>
              {filteredPosts.length === 0 ? (
                <div className="alert">
                  <p className="lede" style={{ margin: 0 }}>No articles found matching your search.</p>
                  <p>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setSearch('')
                        syncQuery('all', '')
                      }}
                    >
                      Clear filters
                    </button>
                  </p>
                </div>
              ) : (
                <div>
                  {filteredPosts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </Layout>
  )
}
