"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useAuth } from "@/contexts/AuthContext"
import { eventStorage } from "@/utils/eventStorage"

export function SiteHeader() {
  // sets up the ui effects
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  //set up the user role and authentication
  const {isAuthenticated, login,logout} = useAuth()
  const [userRole, setUserRole] = useState<"user" | "mentor" | "admin" | null>(null)

  const jwtUser = eventStorage.getUserDetails()


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(()=>{
    if (isAuthenticated && jwtUser){
        if (jwtUser.roles.includes("admin")){
          setUserRole("admin")
        }else if (jwtUser.roles.includes("mentor")){
          setUserRole("mentor")
        }else {
          setUserRole("user")
        }
    }else {
      setUserRole(null)
    }
  },[jwtUser,isAuthenticated])

  return (
    <header
      className={cn(
        " top-0 w-full z-50 transition-all duration-200",
        isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-1" >
          <Link href="/" className="flex items-center space-x-2">
            <img src="/THiNK_Logo_Updated-01(icon).png" alt="THiNK" className="h-40 w-40" />
            <span className="inline-block font-bold"></span>
          </Link>
        </div>
        <nav className="hidden md:flex gap-6">
          {/* <Link href="/events" className="text-sm font-medium transition-colors hover:text-primary">
            Events
          </Link>
          <Link href="/showcase" className="text-sm font-medium transition-colors hover:text-primary">
            Showcase
          </Link> */}
          {userRole === "admin" && (
            <Link href="/admin" className="text-sm font-medium transition-colors hover:text-primary">
              Admin Portal
            </Link>
          )}
          {userRole === "mentor" && (
            <Link href="/mentor" className="text-sm font-medium transition-colors hover:text-primary">
              Mentor Portal
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-4">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="w-full sm:h-[400px]">
              <nav className="flex flex-col gap-4">
                <Link href="/events" className="text-lg font-medium transition-colors hover:text-primary">
                  Events
                </Link>
                <Link href="/showcase" className="text-lg font-medium transition-colors hover:text-primary">
                  Showcase
                </Link>
                {userRole === "admin" && (
                  <Link href="/admin" className="text-lg font-medium transition-colors hover:text-primary">
                    Admin Portal
                  </Link>
                )}
                {userRole === "mentor" && (
                  <Link href="/mentor" className="text-lg font-medium transition-colors hover:text-primary">
                    Mentor Portal
                  </Link>
                )}
              </nav>
              <div className="mt-6">
                {isAuthenticated ? (
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg" alt="Profile" />
                      <AvatarFallback>PP</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">User Name</p>
                      <p className="text-sm text-muted-foreground">user@example.com</p>
                    </div>
                  </div>
                ) : (
                  <Button
                    className="w-full"
                    onClick={() => {
                      login()
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    Sign In
                  </Button>
                )}
              </div>
              {isAuthenticated && (
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => {
                    logout()
                    // setUserRole(null)
                    // setIsMobileMenuOpen(false)
                  }}
                >
                  Sign Out
                </Button>
              )}
            </SheetContent>
          </Sheet>
          <div className="hidden md:block">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar>
                    <AvatarImage src="/placeholder.svg" alt="Profile" />
                    <AvatarFallback>PP</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">User Name</p>
                      <p className="text-xs leading-none text-muted-foreground">user@example.com</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      console.log("logout button")
                      logout()
                      // setUserRole(null)
                    }}
                  >
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => {
                  login()
                }}
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

