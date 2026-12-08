import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../../../lib/data";
import Nav from "../../../components/Nav";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: `${post.title} — Quorum Labs`, description: post.summary } : {};
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <Nav />
      <article className="section article">
        <Link href="/blog" className="back">Back to blog</Link>
        <h1 className="page-title">{post.title}</h1>
        <small>{new Date(post.date).toLocaleDateString("en-US", { dateStyle: "long" })} · {post.read} read</small>
        {post.body.map((para, i) => <p key={i}>{para}</p>)}
        <p><Link href="/#contact" className="btn">Talk to our team</Link></p>
      </article>
    </>
  );
}
