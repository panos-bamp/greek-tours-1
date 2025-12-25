import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RouteCardProps {
  from: string;
  to: string;
  duration: string;
  distance: string;
}

export default function RouteCard({ from, to, duration, distance }: RouteCardProps) {
  const slug = `${from.toLowerCase().replace(/\s+/g, '-')}-${to.toLowerCase().replace(/\s+/g, '-')}`;
  
  return (
    <Link 
      href={`/routes/${slug}`}
      className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 group"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold">{from}</h3>
          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
        </div>
        <p className="text-lg font-semibold text-gray-700 mb-4">{to}</p>
        <div className="mt-auto flex items-center justify-between text-sm text-gray-600">
          <span>{duration}</span>
          <span>{distance}</span>
        </div>
      </div>
    </Link>
  );
}
