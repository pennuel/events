import { NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';

interface FusionAuthConfig {
    apiKey: string;
    baseUrl: string;
}

const config: FusionAuthConfig = {
    baseUrl: process.env.AUTH_SERVER_URL || '',
};

export async function getFusionAuthUser(userId: string) {
    try {
        const cookieStore = cookies()
        let token = cookieStore.get('authToken')

        const response = await fetch(`${config.baseUrl}/api/user/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token.value}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user from FusionAuth');
        }

        const data = await response.json();
        return data.user;

    } catch (error) {
        console.error('Error fetching FusionAuth user:', error);
        throw error;
    }
}

export async function POST(req: Request) {
    try {
        const user = req.body || {};
        

        const userId = user.userId || "";
        console.log('userId:', userId);




    //     if (!userId) {
    //         return NextResponse.json({ error: 'User ID not provided' }, { status: 400 });
    //     }

    //     const response = await fetch(`${process.env.AUTH_SERVER_URL}/api/user/${userId}`, {
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //     });

    //     if (!response.ok) {
    //         throw new Error('Failed to fetch user from Think Auth');
    //     }

    //     const data = await response.json();

    //     // Store in database
    //     const storeResponse = await fetch(`${process.env.CALLBACK_URL}/api/auth/user/store`, {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify({ user: data.user }),
    //     });

    //     if (!storeResponse.ok) {
    //         throw new Error('Failed to store user data');
    //     }
        
    //    const storeData = storeResponse.json();

    //     return NextResponse.json(
    //         {
    //             user: data.user,
    //             stored: storeData,
    //         });

    } catch (error) {
        console.error('Error fetching user:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
