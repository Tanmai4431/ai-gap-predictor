import Link from 'next/link'
import SanityImage from './SanityImage'

interface FooterProps {
  footerText?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  footerLogo?: any
  footerLinks?: {
    label: string
    href: string
  }[]
}

export function Footer({ footerText, footerLogo, footerLinks }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-16 mt-24">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          {footerLogo ? (
            <div className="relative w-32 h-10 mb-6">
               <SanityImage asset={footerLogo} alt="Logo" fill className="object-contain object-left" />
            </div>
          ) : (
            <h3 className="text-xl font-bold text-slate-900 mb-6">CareerPath AI</h3>
          )}
          <p className="text-slate-600 leading-relaxed max-w-sm">
            {footerText || "AI-powered skill gap analysis and career roadmap generator for professionals and learners."}
          </p>
        </div>
        
        {/* Dynamic Links Section */}
        {footerLinks && footerLinks.length > 0 && (
           <div className="col-span-2 lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-slate-900 mb-6">Quick Links</h4>
                <ul className="space-y-4 text-slate-600">
                  {footerLinks.map((link, i) => (
                    <li key={i}>
                      <Link href={link.href} className="hover:text-primary transition-colors block">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
           </div>
        )}
      </div>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-200 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} CareerPath AI. All rights reserved.
      </div>
    </footer>
  )
}
