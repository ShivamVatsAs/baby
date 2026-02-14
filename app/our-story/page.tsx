import Link from "next/link";
import FloatingElements from "../components/FloatingElements";

export default function OurStory() {
    return (
        <div className="valentine-page">
            <FloatingElements />

            <div className="glass-card">
                <h1 className="section-title">Our Story 💫</h1>

                <div style={{ textAlign: "center" }}>
                    <span className="date-badge">📅 10th May 2025</span>
                </div>

                <hr className="romantic-divider" />

                <p className="body-text fade-in-up stagger-1">
                    Some people search their whole lives for a love like ours.
                    <br />
                    But destiny had already written our names together.
                </p>

                <p className="quote-text fade-in-up stagger-2">
                    &ldquo;On the 10th of May 2025, the universe smiled, because two
                    souls that were always meant to find each other — finally
                    did.&rdquo; 🌟
                </p>

                <p className="body-text fade-in-up stagger-3" style={{ marginTop: "1rem" }}>
                    That day changed everything for me. I didn&apos;t just meet a person —
                    I met my whole world. From that moment, every heartbeat, every
                    thought, every dream has had your name written on it.
                </p>

                <p className="quote-text fade-in-up stagger-4">
                    &ldquo;They say you only fall in love once, but every time I look
                    at you, Arya, I fall in love all over again — deeper than the time
                    before.&rdquo; 💖
                </p>

                <p className="body-text fade-in-up stagger-5" style={{ marginTop: "1rem" }}>
                    It&apos;s been months since that beautiful day, and every single moment
                    with you has been a gift. You are the best thing that ever happened
                    to me.
                </p>

                <div style={{ textAlign: "center" }}>
                    <Link href="/my-heart" className="nav-button">
                        What My Heart Says →
                    </Link>
                </div>
            </div>
        </div>
    );
}
