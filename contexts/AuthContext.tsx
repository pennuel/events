"use client"
import { createContext, useContext, useState, useEffect } from 'react'



interface JWTUser {
  id: string;
  roles: string[];
  applicationId: string;
 }



//   loo

interface AuthResponse {
  isAuthenticated: boolean;
  user: JWTUser | null;
  error?: {
    message: string;
    details?: any;
  };
}


interface AuthContextType {
  isAuthenticated: boolean

  loading: boolean
  login: () => void
  logout: () => void
  error: string | null
  signUp: () => void
  checkAuth: () => void 
  // updateUser: (userData: Partial<User>) => void
}
// here we are initializing the context with the default values then we shall share this through out the app.
const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  loading: true,
  login: () => { },
  logout: () => { },
  signUp: () => { },
  checkAuth: () => { },
  error: null
  // updateUser: () => { }
})


// this is the provider that will be used to wrap the app and provide the context to the app.
// the provider will prevent the wrong components from rendering

// since the auth provider is working to handle the authentication of the user,
// i can add a function that will check if the user is authenticated or not.

export function AuthProvider({ children }: { children: React.ReactNode }) {


  // everything below is used to create and manage the state of the context.

  const [authState, setAuthState] = useState<{
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;

  }>({
    isAuthenticated: false,
    loading: true,
    error: null,

  })


  // calls the checkauth function to check if the user is authenticated or not.
  useEffect(() => {
    checkAuth()
  }, [])



  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/jwt');
      const data: AuthResponse = await response.json();

      if (!response.ok) {
        setAuthState({
          isAuthenticated: false,
          loading: false,
          error: data.error?.message || 'Authentication failed'
        });
        
        localStorage.setItem('user', "")

        // Redirect to login page if not authenticated
        login();
        return;
      }

      // this will release the user data from the JWT token and the role of the user.
      if (data.isAuthenticated && data.user) {
        console.log("User is authenticated")

        localStorage.setItem('user', JSON.stringify(data.user))


        setAuthState({
          isAuthenticated: true,
          loading: false,
          error: null
        });
      
      } else {
        localStorage.setItem('user', "")
        setAuthState({
          isAuthenticated: false,
 
          loading: false,
          error: 'User not authenticated'
        });

      }
    } catch (error) {
      console.error('Auth check failed:', error);

      localStorage.setItem('user', "")
      setAuthState({
        isAuthenticated: false,
        loading: false,
        error: 'Failed to check authentication'
      });
    }
  };


  // redirect the user to the login page
  const login = async () => {
    try {
      setAuthState({ ...authState, loading: true });
      console.log("checking auth")
      const response = await fetch('/api/auth/jwt');
      const data: AuthResponse = await response.json();

      localStorage.setItem('user', "")

      if (!response.ok) {
        // Redirect to login page if not authenticated
        // Redirect to login page if not authenticated
        const loginUrl = process.env.THINK_LOGIN_URL;
        const returnUrl = window.location.origin;
        const appId = process.env.APP_ID;
        const callbackUrl = `${process.env.CALLBACK_URL}`;

        //go the user login page

        window.location.href = `${loginUrl}/auth/login?returnUrl=${returnUrl}&callback=${callbackUrl}/auth/callback&appId=${appId}`;
      }


      //Process the data to get the user

    } catch (error) {
      console.error('Login failed:', error);
      setAuthState({
        isAuthenticated: false,
        loading: false,
        error: 'Login failed'
      });
    }
  };



  // to logout the user 
  const logout = async () => {
    try {
      console.log("logout")
 

      // Call logout API
      const response = await fetch('/api/auth/logout', {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

      localStorage.setItem('user', "")
      // Reset state
      setAuthState({
        isAuthenticated: false,
        loading: false,
        error: null
      });

      console.log("logout state changed")
      // Redirect to login page
      checkAuth()

    } catch (error) {
      console.error('Logout failed:', error);
      setAuthState({
        ...authState,
        loading: false,
        error: 'Logout failed'
      });
    }
  }

  // const updateUser = async (userData: Partial<User>) => {
  //   editUser()
  // }

  // function editUser() {
  //   window.location.href = process.env.NEXT_PUBLIC_ONBOARDING_URL || '';
  // }

  async function refetchUserData() {
    try {
      const response = await fetch('/api/refresh-user');
      if (!response.ok) throw new Error('Request failed');
      const updated = await response.json();
      setAuthState((prev) => ({ ...prev, jwtUser: updated }));
    } catch (error) {
      console.error(error);
    }
  }


// Redirect the user to the sign up page
  async function signUp() {
    try {
      setAuthState({ ...authState, loading: true });

      // scenario 1: user is not authenticated
      console.log("checking auth")
      const response = await fetch('/api/auth/jwt');
      const data: AuthResponse = await response.json();

      localStorage.setItem('user', "")

      if (!response.ok) {
        // Redirect to login page if not authenticated
        const signUpUrl = process.env.THINK_LOGIN_URL;
        const returnUrl = window.location.origin;
        const appId = process.env.APP_ID;
        const callbackUrl = `${process.env.CALLBACK_URL}`;
        
        //go the user login page
        window.location.href = `${signUpUrl}/auth/register?returnUrl=${returnUrl}&callback=${callbackUrl}/login/callback&appId=${appId}`;
        return
      }

    } catch (error) {
      console.error('Registration failed:', error);
      localStorage.setItem('user', "")
      setAuthState({
        isAuthenticated: false,

        loading: false,
        error: 'Registration failed'
      });
    }
  }


  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
        signUp,
        checkAuth,
        // updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

//this is the custom hook created to use the context and help prevent issues with the context incase it doesn't have the right values.
export const useAuth = () => useContext(AuthContext)
