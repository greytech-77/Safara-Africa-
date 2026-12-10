import Link from "next/link";

// Arabic 404
export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy text-center text-white">
      <div className="container-x">
        <p className="mb-4 text-[15px] text-gold-light">404</p>
        <h1 className="font-serif text-5xl sm:text-7xl">لم نعثر على هذه الصفحة</h1>
        <p className="mt-6 text-[18px] leading-[2] text-white/80">ربما نُقلت الصفحة التي تبحثون عنها أو لم تعد موجودة.</p>
        <Link href="/ar/habibi-in-serengeti" className="btn-primary mt-10">العودة إلى حبيبي في سيرينغيتي</Link>
      </div>
    </section>
  );
}
