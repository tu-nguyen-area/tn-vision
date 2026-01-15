import Link from 'next/link';

export default function Header() {
  return (
  <>

  <header>
    <section className="flex justify-between p-1 bg-gradient-to-r
      from-blue-500 via-purple-500 to-rose-500 text-white"
    >
      <Link href="/">
        TN VISION
      </Link>
      <Link href="/" className="hidden md:inline">
        Products
      </Link>
      <Link href="/" className="hidden md:inline">
        Services
      </Link>
      <Link href="/" className="hidden md:inline">
        Pricing
      </Link>
      <Link href="/" className="hidden md:inline">
        Docs
      </Link>
      <Link href="/" className="hidden md:inline">
        About
      </Link>
      <p>tu-nguyen@tn-technology.com</p>
    </section>
  </header>

  </>
  );
}
