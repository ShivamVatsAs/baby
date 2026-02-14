import Link from "next/link";
import FloatingElements from "../components/FloatingElements";

export default function Forever() {
    return (
        <div className="valentine-page">
            <FloatingElements />

            <div className="glass-card final-card">
                <span className="heart-icon">💝</span>

                <h1 className="section-title">Forever &amp; Always</h1>

                <hr className="romantic-divider" />

                <p className="quote-text fade-in-up stagger-1">
                    &ldquo;If I had to choose between breathing and loving you, I would
                    use my last breath to say — I love you, Arya.&rdquo; 🌹
                </p>

                <p className="body-text fade-in-up stagger-2" style={{ marginTop: "1.5rem" }}>
                    You are the most beautiful person I have ever known.
                    <br />
                    You are the most beautiful person I will ever know.
                    <br />
                    And I am the luckiest person alive because you chose me.
                </p>

                <div className="fade-in-up stagger-3" style={{ marginTop: "2rem" }}>
                    <p className="love-declaration">I Love You, Arya</p>
                </div>

                <p className="quote-text fade-in-up stagger-4">
                    &ldquo;In this lifetime and in every lifetime after — it will
                    always be you. Only you. Forever you.&rdquo; ♾️💕
                </p>

                <p className="body-text fade-in-up stagger-5" style={{ marginTop: "1.5rem" }}>
                    Happy Valentine&apos;s Day, my love.
                    <br />
                    Here&apos;s to us — today, tomorrow, and always. 🥂✨
                </p>

                <div style={{ textAlign: "center" }}>
                    <Link href="/" className="back-link">
                        ❤ Back to the beginning
                    </Link>
                </div>
            </div>
        </div>
    );
}
