import Link from "next/link";
import { posts } from "../../lib/data";
import Nav from "../../components/Nav";

export const metadata = { title: "Blog — Quorum Labs" };

export default function Blog() {
  return (
    <>
      <Nav />
      <main className="section">
        <h1 className="page-title">Blog</h1>
        <ul className="posts">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}><h2>{p.title}</h2></Link>
              <p>{p.summary}</p>
              <small>{new Date(p.date).toLocaleDateString("en-US", { dateStyle: "long" })} · {p.read} read</small>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
