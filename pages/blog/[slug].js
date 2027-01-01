import Head from 'next/head'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import Layout from '../../components/Layout'
import PostHeader from '../../components/blog/PostHeader'
import TableOfContents from '../../components/blog/TableOfContents'
import RelatedPosts from '../../components/blog/RelatedPosts'
import MedicalDisclaimer from '../../components/blog/MedicalDisclaimer'
import { SourceList } from '../../components/blog/Citation'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '../../lib/posts'
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  SITE_URL,
} from '../../lib/seo'

export async function getStaticPaths() {
  const posts = getAllPosts()
  return {
    paths: posts.map((post) => ({ params: { slug: post.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const fullPost = getPostBySlug(params.slug)
  const relatedPosts = getRelatedPosts(params.slug, 3)

  const { content, ...post } = fullPost

  const headingRegex = /^(#{2,3})\s+(.+)$/gm
  const headings = []
  let match
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2]
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
    headings.push({ id, text, level })
  }

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeStringify)
    .process(content)

  return {
    props: {
      post,
      htmlContent: processedContent.toString(),
      headings,
      relatedPosts,
      relatedService: relatedServiceFor(params.slug, post.category, post.tags),
    },
  }
}

function relatedServiceFor(slug, category, tags) {
  const haystack = `${slug} ${category || ''} ${(tags || []).join(' ')}`.toLowerCase()
  if (haystack.includes('laser') || haystack.includes('lllt')) {
    return { href: '/laser-hair-therapy-st-louis', label: 'Laser hair therapy in St. Louis' }
  }
  if (haystack.includes('extension')) {
    return { href: '/hair-extensions-st-louis-galleria', label: 'Hair extensions at the Galleria' }
  }
  if (
    haystack.includes('women') ||
    haystack.includes('wig') ||
    haystack.includes('topper') ||
    haystack.includes('female') ||
    haystack.includes('menopause') ||
    haystack.includes('pcos') ||
    haystack.includes('postpartum')
  ) {
    return { href: '/womens-hair-replacement-st-louis', label: 'Women\'s hair replacement in St. Louis' }
  }
  if (haystack.includes('system') || haystack.includes('male') || haystack.includes('men')) {
    return { href: '/mens-hair-systems-st-louis', label: 'Men\'s hair systems in St. Louis' }
  }
  return { href: '/services', label: 'Hair services in St. Louis' }
}

export default function BlogPost({ post, htmlContent, headings, relatedPosts, relatedService }) {
  const fullUrl = `${SITE_URL}/blog/${post.slug}`

  return (
    <Layout>
      <Head>
        <title>{post.title} | Brian Ivie Hair &amp; Extensions</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={fullUrl} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={fullUrl} />
        <meta property="og:site_name" content="Brian Ivie Hair & Extensions" />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:modified_time" content={post.dateModified || post.date} />
        <meta property="article:author" content="Brian Ivie" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        {post.tags && post.tags.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateArticleSchema(post)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateBreadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Blog', url: `${SITE_URL}/blog` },
              { name: post.title, url: fullUrl },
            ])),
          }}
        />
      </Head>

      <main className="section-tight">
        <div className="wrap article-layout" style={{ display: 'grid', gap: '2rem' }}>
          <article>
            <PostHeader post={post} />
            <div className="blog-content" dangerouslySetInnerHTML={{ __html: htmlContent }} />
            {post.sources && <SourceList sources={post.sources} />}
            <MedicalDisclaimer />
            <aside className="related-service">
              <h2>Related service</h2>
              <p>
                <a href={relatedService.href}>{relatedService.label}</a>
              </p>
              <p>
                <a href="/book">Book a private consultation</a>
              </p>
            </aside>
          </article>
          <aside>
            <TableOfContents headings={headings} />
          </aside>
        </div>
        <div className="wrap">
          <RelatedPosts posts={relatedPosts} />
        </div>
      </main>
    </Layout>
  )
}
