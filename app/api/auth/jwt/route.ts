import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import * as jose from 'jose'
import { join } from 'path'
import { readFileSync } from 'fs'

interface JWTPayload {
  aud: string
  exp: number
  iat: number
  iss: string
  sub: string
  jti: string
  authenticationType: string
  applicationId: string
  roles: string[]
  auth_time: number
  tid: string
}

// left to do is the handle the refresh token



export async function GET() {
  try {
    const cookieStore = cookies()
    let token = cookieStore.get('authToken')


    if (!token) {
      return NextResponse.json(
        { isAuthenticated: false },
        { status: 404 }
      )
    }

    
    // Read public key from project root
    const publicKeyPath = join(process.cwd(), 'app','api','auth','jwt', 'keys', 'rsa.key.pub')

    
    const publicKey = readFileSync(publicKeyPath, 'utf8')
    
    // Import public key for jose
    const key = await jose.importSPKI(publicKey, 'RS256')


    console.log("JWT Token", process.env.JWT_AUDIENCE)
    const { payload, protectedHeader } = await jose.jwtVerify(token?.value, key, {
      issuer: process.env.JWT_ISSUER,
      audience: process.env.JWT_AUDIENCE,
    })

    const decodedToken = payload 


    return NextResponse.json({
      isAuthenticated: true,
      user: {
        id: decodedToken.sub,
        roles: decodedToken.roles,
        applicationId: decodedToken.applicationId
      }
    })

  } catch (error) {
    if (error instanceof jose.errors.JWTExpired) {

      console.log(error)
      return NextResponse.json({
        isAuthenticated: false,
        error: 'Token expired',
        details: {
          expiry: error.claim,
          reason: error.reason
        }
      }, { status: 401 })
    }

    if (error instanceof jose.errors.JWTClaimValidationFailed) {
      console.log(error)
      return NextResponse.json({
        
        isAuthenticated: false,
        error: 'Token validation failed',
        details: {
          claim: error.claim,
          reason: error.reason
        }
      }, { status: 401 })
    }

    console.log(error)

    return NextResponse.json({
      isAuthenticated: false,
      error: 'Authentication failed'
    }, { status: 401 })
  }
}