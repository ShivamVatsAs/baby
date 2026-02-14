import Link from "next/link";
import FloatingElements from "../components/FloatingElements";

export default function MyHeart() {
    return (
        <div className="valentine-page">
            <FloatingElements />

            <div className="glass-card">
                <h1 className="section-title">What My Heart Says 💗</h1>

                <hr className="romantic-divider" />

                <p className="body-text fade-in-up stagger-1">
                    Arya, I want to be honest with you —
                    <br />
                    from the deepest corners of my heart.
                </p>

                <p className="quote-text fade-in-up stagger-2">
                    &ldquo;I know sometimes I make silly mistakes. I know sometimes the
                    situations I am in aren&apos;t the best. I know sometimes you get angry,
                    and honestly — I understand. You have every right to feel that
                    way.&rdquo;
                </p>

                <p className="body-text fade-in-up stagger-3" style={{ marginTop: "1rem" }}>
                    But here&apos;s what will never change —
                </p>

                <p className="quote-text fade-in-up stagger-3">
                    &ldquo;Even on the hardest days, even when the world feels heavy,
                    even when you&apos;re angry at me — I love you. I love you more than
                    words could ever say. I love you more than I loved you
                    yesterday, and I will love you even more tomorrow.&rdquo; 💕
                </p>

                <p className="quote-text fade-in-up stagger-4">
                    &ldquo;You are not just my girlfriend, Arya — you are my safe
                    place, my comfort, my reason to smile when nothing else makes
                    sense. When the whole world turns its back on me, I know your love
                    will still be there.&rdquo; 🌹
                </p>

                <p className="body-text fade-in-up stagger-5" style={{ marginTop: "1rem" }}>
                    I promise to work on us, every single day.
                    <br />
                    Because you, Arya, are worth everything. 💖
                </p>

                <div style={{ textAlign: "center" }}>
                    <Link href="/forever" className="nav-button">
                        My Promise to You →
                    </Link>
                </div>
            </div>
        </div>
    );
}
