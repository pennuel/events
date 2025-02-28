import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background py-4 px-16 sm:px-8">
      <div className="container py-4 px-16 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">

                
            <div className="flex gap-2 max-w-md">
            <div className="w-[10rem] h-[7.2rem] md:w-[12rem] md:h-[6rem] ml-[-1.5rem]"
                        style={{
                            backgroundSize: 'cover',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center center',
                            backgroundImage: 'url("/THiNK_Logo_Updated-01(icon).png")'
                        }}
                    />
            </div>
            <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
            <address className="not-italic space-y-2 mb-6">
              <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Mirage Towers, Nairobi, Kenya
              </p>
              <p className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+254759759311" className="hover:underline">+254 759 759311</a>
              </p>
              <p className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:info@think.co.ke" className="hover:underline">info@think.co.ke</a>
              </p>
            </address>
            
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div className="space-y-3">
              <h4 className="font-medium">Products</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/events">Events</Link>
                </li>
                <li>
                  <Link href="/pragma">Pragma</Link>
                </li>
                <li>
                  <Link href="/plus" className="flex items-center">
                    Plus
                    <span className="ml-1 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-600">New</span>
                  </Link>
                </li>
                <li>
                  <Link href="/faucet">Faucet</Link>
                </li>
                <li>
                  <Link href="/guides">Guides</Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/rules">Rules & Conduct</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/brand">Brand</Link>
                </li>
                <li>
                  <Link href="/careers" className="flex items-center">
                    Careers
                    <span className="ml-1 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-600">Hiring</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

