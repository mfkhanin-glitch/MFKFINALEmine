import Link from 'next/link';

export default function JournalNotFound() {
  return <div className="bg-[#0a0a09] min-h-screen">
    <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-6 pt-32">
      <h1 className="text-4xl text-white font-serif">Journal Entry Not Found</h1>
      <Link href="/blog" className="hero-btn-secondary">Return to Library</Link>
    </div>
  </div>;
}
