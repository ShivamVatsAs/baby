import Link from "next/link";
import FloatingElements from "./components/FloatingElements";

export default function Home() {
  return (
    <div className="valentine-page">
      <FloatingElements />

      <div className="glass-card" style={{ textAlign: "center" }}>
        <span className="heart-icon">💕</span>

        <h1 className="cursive-title">Happy Valentine&apos;s Day</h1>
        <h2
          className="cursive-title"
          style={{ fontSize: "2.8rem", marginTop: "-0.3rem" }}
        >
          Arya
        </h2>

        <hr className="romantic-divider" />

        <p className="subtitle fade-in-up stagger-2">
          Every love story is beautiful,
          <br />
          but ours is my favourite. 💖
        </p>

        <p className="body-text fade-in-up stagger-3">
          Today, and every day, I want you to know
          <br />
          how much you mean to me. You are my everything.
          <br />
          Let me take you on a little journey...
        </p>

        <Link href="/her-beauty" className="nav-button">
          Begin Our Journey ✨
        </Link>
      </div>
    </div>
  );
}
