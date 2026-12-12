import { Cta } from '../components/Blocks.jsx'
import { posts } from '../data/posts.jsx'

export default function BlogPost({ slug }) {
  const post = posts.find((p) => p.slug === slug) || posts[0]
  return (
    <article className="post">
      <div className="post-banner">
        <img src={post.image} alt={post.imageAlt} />
      </div>
      <div className="in">
        <div className="prose">
          <p className="eyebrow">
            <a href="#blog">Blog</a>
          </p>
          <h1>{post.title}</h1>
          <p className="post-byline">
            <em>{post.byline}</em>
          </p>
          {post.body}
          <Cta style={{ marginTop: 40 }}>
            <a className="btn sun" href="#contact">Book a session</a>
          </Cta>
        </div>
      </div>
    </article>
  )
}
