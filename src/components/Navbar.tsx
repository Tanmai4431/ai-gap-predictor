'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import SanityImage from './SanityImage'

interface NavbarProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logo?: any
  logoTitle?: string
  // We accept navLinks but will filter/enforce specific ones for this design request
  navLinks?: {
    label: string
    href: string
  }[]
  ctaText?: string
}

// Strict Requirement: Specific Links Only
const FORCED_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
]

export function Navbar({ logo, logoTitle, ctaText }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Handle scroll effect for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100'
          : 'bg-white/50 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center gap-2">
            {logo ? (
              <div className="relative w-32 h-10">
                 <SanityImage asset={logo} alt="Logo" fill className="object-contain object-left" priority />
              </div>
            ) : (
              <span className="text-2xl font-bold text-slate-900 tracking-tight">
                {logoTitle || "SkillGap AI"}
              </span>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {FORCED_LINKS.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/get-started">
              <Button className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-medium shadow-lg shadow-blue-500/20">
                {ctaText || "Get Started"}
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-foreground hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b animate-in slide-in-from-top-5 absolute top-20 left-0 right-0 shadow-xl h-screen">
          <div className="px-4 pt-4 pb-6 space-y-4">
            {FORCED_LINKS.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="block px-4 py-3 text-lg font-medium rounded-lg text-slate-600 hover:bg-blue-50 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6 px-4">
              <Link href="/get-started" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full justify-center rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg shadow-blue-500/20 h-12 text-lg">
                  {ctaText || "Get Started"}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
