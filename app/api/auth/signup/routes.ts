import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { User } from '@/models/User';

// Handle POST requests for user signup
export async function POST(req: Request) {
    try {
        // Connect to MongoDB database
        await connectToDatabase();
        // Parse the request body to get user data
        const userData = await req.json();

        // Create a new user document in the database
        const user = await User.create({
            user_id: userData.user_id,
            // Store THiNKID-specific user information
            THiNKID_data: {
                email: userData.email,
                name: userData.name,
                roles: userData.roles,
                applicationId: userData.applicationId
            },
            // Set default app preferences
            app_data: {
                preferences: {
                    theme: 'light',
                    notifications: true
                }
            }
        });

        // Return the created user with 201 (Created) status
        return NextResponse.json(user, { status: 201 });
        
    } catch (error: any) {
        // Log and handle any errors during the signup process
        console.error('Signup error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create user' },
            { status: 500 }
        );
    }
}