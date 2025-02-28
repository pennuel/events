import { NextResponse } from 'next/server';
import { addUserToTeam, removeUserFromTeam } from '@/lib/team/db';

export async function POST(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const memberData = await request.json();
        const result = await addUserToTeam(params.eventId, params.teamId, memberData);
        return NextResponse.json(result);
        // return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to add member to team' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const { userId } = await request.json();
        const result = await removeUserFromTeam(params.eventId, params.teamId, userId);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to remove member from team' },
            { status: 500 }
        );
    }
}
