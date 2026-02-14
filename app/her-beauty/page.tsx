import Link from "next/link";
import FloatingElements from "../components/FloatingElements";

export default function HerBeauty() {
    return (
        <div className="valentine-page">
            <FloatingElements />

            <div className="glass-card">
                <h1 className="section-title">Your Beauty, Arya 🌹</h1>

                <hr className="romantic-divider" />

                <p className="quote-text fade-in-up stagger-1">
                    &ldquo;I have seen the most beautiful sunsets and the most stunning
                    stars, but nothing in this universe compares to the beauty I see when
                    I look at you, Arya.&rdquo;
                </p>

                <p className="quote-text fade-in-up stagger-2">
                    &ldquo;Your smile — oh, that smile — it could light up the darkest
                    corners of my world. When you laugh, I swear the flowers bloom just
                    to hear you.&rdquo; 🌸
                </p>

                <p className="quote-text fade-in-up stagger-3">
                    &ldquo;Your eyes hold an entire galaxy, and I keep getting lost in
                    them — willingly, hopelessly, and happily.&rdquo; ✨
                </p>

                <p className="quote-text fade-in-up stagger-4">
                    &ldquo;You are the most beautiful person I have ever known, and the
                    most beautiful I will ever know. Inside and out — you are
                    breathtaking.&rdquo; 💕
                </p>

                <hr className="romantic-divider" />

                <p className="body-text fade-in-up stagger-5">
                    Arya, your beauty isn&apos;t just in the way you look — it&apos;s in the way
                    you care, the way you love, the way you make everything around you
                    more beautiful just by being there.
                </p>

                <div style={{ textAlign: "center" }}>
                    <Link href="/our-story" className="nav-button">
                        Our Story Together →
                    </Link>
                </div>
            </div>
        </div>
    );
}
