import Link from "next/link";
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy text-center text-white">
      <div className="container-x">
        <h1 className="h-display text-5xl sm:text-7xl">This trail has gone cold</h1>
        <p className="mt-6 text-white/90">The page you were looking for has moved or no longer exists.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/tours" className="btn-light">See our trips</Link>
          <Link href="/contact" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">Ask us</Link>
        </div>
      </div>
    </section>
  );
}
