import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-resort-sand text-center px-6">
      <h1 className="text-6xl font-serif mb-4">404</h1>
      <p className="text-lg mb-8 uppercase tracking-widest text-resort-olive">Page not found</p>
      <Link to="/" className="px-8 py-3 border border-resort-charcoal hover:bg-resort-charcoal hover:text-resort-sand transition duration-300 tracking-widest uppercase text-sm">
        Return Home
      </Link>
    </div>
  );
}
