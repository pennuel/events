import { NextResponse } from 'next/server';
import { createTeam, getAllTeams } from '@/lib/team/db';

export async function POST(
    request: Request,
    { params }: { params: { eventId: string } }
) {
    try {
        const teamData = await request.json();
        const result = await createTeam(params.eventId, teamData);

        console.log('Team created:', result);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create team' },
            { status: 500 }
        );
    }
}

export async function GET(
    request: Request,
    { params }: { params: { eventId: string } }
) {
    try {
        const teams = await getAllTeams(params.eventId);
        return NextResponse.json(teams);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch teams' },
            { status: 500 }
        );
    }
}
