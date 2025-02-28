import { NextResponse } from 'next/server';
import { addUser, getUser, deleteUser } from '@/lib/user/db';
import { User } from '@/types/user'; // Make sure you have this type defined
import { cookies } from 'next/headers';



async function getUserFromFusionAuth(userId: string) {
    try {

        
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to find user' },
            { status: 500 }
        );
    }
}



// Create user
export async function POST(request: Request) {
    try {
        //get the user id
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId') || '';

        //this is replaced by the user data from the cookie.
        const userData = {
            thinkIDData: {},
            events: []
        }

        const newUser = await addUser( userId, userData);
        if (!newUser.success) {
            return NextResponse.json(
                { error: 'Failed to create user' },
                { status: 400 }
            );
        }
        return NextResponse.json({ userId: userId }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create user' },
            { status: 500 }
        );
    }
}



// Get user
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        
        console.log(userId);
        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            );
        }

        const user = await getUser(userId);
        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(user);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch user' },
            { status: 500 }
        );
    }
}

// Delete user
export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            );
        }

        await deleteUser(userId);
        return NextResponse.json({ message: 'User deleted successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to delete user' },
            { status: 500 }
        );
    }
}
