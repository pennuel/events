"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Icons } from "@/components/icons"
import { useAuth } from "@/contexts/AuthContext"

const NEXT_PUBLIC_THINK_LOGIN_URL = process.env.NEXT_PUBLIC_THINK_LOGIN_URL

export default function SignInPage() {
  const {login} = useAuth()
  const handleSignIn = () => {
    login();
  }

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <Card className="w-[350px]">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Sign in</CardTitle>
          <CardDescription>Sign in using your THiNK account</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={handleSignIn}>
            {/* <Icons className="mr-2 h-4 w-4" /> */}
            Sign in with THiNK
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

