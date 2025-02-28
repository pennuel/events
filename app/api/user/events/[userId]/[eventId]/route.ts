import { NextResponse } from 'next/server';
import { 
    addEvent, 
    removeEvent, 
    getUserEventDetails
} from '@/lib/user/db';

export async function POST(
    request: Request,
    { params }: { params: { userId: string; eventId: string } }
) {
    try {
        await addEvent(params.userId, params.eventId);
        return NextResponse.json({ message: 'Event registration successful' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to register for event' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { userId: string; eventId: string } }
) {
    try {
        await removeEvent(params.userId, params.eventId);
        return NextResponse.json({ message: 'Event unregistration successful' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to unregister from event' },
            { status: 500 }
        );
    }
}

export async function GET(
    request: Request,
    { params }: { params: { userId: string; eventId: string } }
) {
    try {
        const { isRegistered, data } = await getUserEventDetails(params.userId, params.eventId);
        return NextResponse.json({ isRegistered, data});
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to get registration status' },
            { status: 500 }
        );
    }
}
