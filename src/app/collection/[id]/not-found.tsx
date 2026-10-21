import Link from 'next/link';

export default function ProductNotFound() {
  return <div className="min-h-screen bg-[#0a0a09] flex flex-col items-center justify-center space-y-6">
    <p className="text-white text-2xl font-serif">Piece Not Found</p>
    <Link href="/" className="text-accent uppercase tracking-widest text-xs border-b border-accent pb-1">Return to MF.Khan Home</Link>
  </div>;
}
