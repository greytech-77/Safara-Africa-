import Link from "next/link";
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy text-center text-white">
      <div className="container-x">
        <p className="eyebrow mb-4">404</p>
        <h1 className="h-display text-5xl sm:text-7xl">This trail has gone cold</h1>
        <p className="mt-6 text-white/75">The page you were looking for has moved or no longer exists.</p>
        <Link href="/" className="btn-primary mt-10">Back to home</Link>
      </div>
    </section>
  );
}
