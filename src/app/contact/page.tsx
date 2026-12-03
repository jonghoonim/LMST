export const metadata = { title: "Contact | LMST" };

export default function ContactPage() {
    return (
        <section className="grid grid-cols-1 gap-x-[var(--gap)] pt-[var(--outer-y)] lg:grid-cols-12">
            <h2 className="mb-[var(--leading)] lg:col-span-3">Contact</h2>
            <div className="lg:col-span-9">
                <p><a href="mailto:jim@lmst.kr" className="underline underline-offset-[0.15em]">jim@lmst.kr</a></p>
                <p><a href="https://www.instagram.com/jim_lmst/" className="underline underline-offset-[0.15em]">Instagram @jim_lmst</a></p>
                <p className="mt-[var(--leading)]">
                    LMST Architects<br />
                    B1 Garage 187, 150 Yeongdeungpo-ro, Yeongdeungpo-gu, Seoul
                </p>
            </div>
        </section>
    );
}
