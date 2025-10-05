// Footer component
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-lg font-semibold">NextJS 15 Best Practices</h2>
            <p className="text-sm text-gray-500 mt-1">
              A clean and modular Next.js application
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="/about" 
              className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
            <Link 
              href="/privacy" 
              className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              Privacy
            </Link>
            <Link 
              href="/terms" 
              className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} NextJS 15 Best Practices. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}