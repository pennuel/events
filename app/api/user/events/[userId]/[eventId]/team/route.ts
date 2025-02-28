 import { NextResponse } from 'next/server';
import {  removeEventTeam, updateEventData } from '@/lib/user/db';

export async function POST(
    request: Request,
    { params }: { params: { userId: string; eventId: string } }
) {
    try {
        const { teamId } = await request.json();
        await updateEventData(params.userId, params.eventId, [{ teamId: teamId }]);
        console.log('teamId', teamId);
        return NextResponse.json({ message: 'Team updated successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update team' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { userId: string; eventId: string } }
) {
    try {
        await removeEventTeam(params.userId, params.eventId);
        return NextResponse.json({ message: 'Team removed successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to remove team' },
            { status: 500 }
        );
    }
}
