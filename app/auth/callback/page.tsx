"use client"

import { Suspense, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { eventStorage } from "@/utils/eventStorage";


// This is handling the login and sign up of the user 
  // therefore should the user data state be stored here or in the AuthContext.tsx
  // This is the callback page for the authentication process

const AuthCallback =() => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated,login,checkAuth} = useAuth();

  const jwtUser = eventStorage.getUserDetails()

  const createUser = async (userId:String) => {
    try {
      const response = await fetch(`/api/user?userId=${userId}`, {
        method: "POST",
      })
      if (!response.ok) {
        throw new Error("Failed to create user")
      }
      const data = await response.json()
      return {success: true, data}
    } catch (err) {
      return err instanceof Error ? err.message : "An unknown error occurred"
  }
  }


  const fetchUser = async (userId:string) => {
   
    try {
      const response = await fetch(`/api/user?userId=${userId}`,
        {method: "GET",})
        
      if (!response.ok) {
        throw new Error("Failed to fetch user data")
      }
      const data = await response.json()
      return data
    } catch (err) {
     return err instanceof Error ? err.message : "An unknown error occurred"
    } 
  }



  useEffect(() => {
    const handleCallback = async () => {
      const returnUrl = searchParams.get('returnUrl') || '/';
      const action = searchParams.get('action');
      console.log('Return URL:', returnUrl);
      console.log('Action:', action);

      try {

        console.log('Login function from useAuth hook:');

        // Call the login function from useAuth hook
        // await login();
        if (action === 'sign-in') {
          console.log("sign in the user")
          checkAuth();
          if (isAuthenticated && jwtUser) {
            fetchUser(jwtUser.id);
            }

          // Redirect to the return URL after successful authentication
          router.push(returnUrl);

        } else if (action === 'sign-up') {

          // Redirect to the return URL after successful registration
          console.log("sign up the user")
          const response = await fetch('/api/auth/jwt');
          const data = await response.json();
          
          if (!response.ok) {
                login();
                  return;
          }

          // this will release the user data from the JWT token and the role of the user.
          if (data.isAuthenticated && data.user) {
            await createUser(data?.user?.id);
            await fetchUser(data?.user?.id);
          }


          // Redirect to the return URL after successful registration
          router.push(returnUrl);
          }

      } catch (error) {
        console.error('Error during authentication:', error);
        router.push('/login?error=Authentication failed');
      }
    };

    handleCallback();
  }, [router, searchParams]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Processing authentication...</p>
    </div>
  );
}

const AuthCallbackPage = () => {
  return (
  <Suspense fallback={<div>Loading...</div>}>
    <AuthCallback />
  </Suspense>
  )
}

export default AuthCallbackPage;

