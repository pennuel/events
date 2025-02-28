import { NextResponse } from 'next/server'

export async function POST() {
    try {
        // Create a response object
        const response = NextResponse.json(
            { success: true, message: 'Logged out successfully' },
            { status: 200 }
        )


        // Clear all authentication cookies by setting them to expire
        response.cookies.set('session', '', {
            expires: new Date(0),
            path: '/',
        })

        response.cookies.set('authToken', '', {
            expires: new Date(0),
            path: '/',
        })
        response.cookies.set('user', '', {
            expires: new Date(0),
            path: '/',
        })

        response.cookies.set('refresh_token', '', {
            expires: new Date(0),
            path: '/',
        })

        return response
    } catch (error) {
        return NextResponse.json(
            { success: false, message: 'Logout failed' },
            { status: 500 }
        )
    }
}