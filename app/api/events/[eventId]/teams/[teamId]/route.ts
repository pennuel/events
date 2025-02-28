import { NextResponse } from 'next/server';
import { 
    getTeamById, 
    updateTeam, 
    deleteTeam 
} from '@/lib/team/db';

export async function GET(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const team = await getTeamById(params.eventId, params.teamId);

        console.log('Team:', team);
        if (!team) {
            return NextResponse.json(
                { error: 'Team not found' },
                { status: 404 }
            );
        }
        return NextResponse.json(team);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch team' },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const updateData = await request.json();
        const result = await updateTeam(params.eventId, params.teamId, updateData);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update team' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const result = await deleteTeam(params.eventId, params.teamId);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to delete team' },
            { status: 500 }
        );
    }
}
