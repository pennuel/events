import { NextResponse } from 'next/server';
import { updateTeamSubmission, createTeamSubmission } from '@/lib/team/db';

export async function PUT(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const submissionData = await request.json();
        const result = await updateTeamSubmission(params.eventId, params.teamId, submissionData);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update team submission' },
            { status: 500 }
        );
    }
}

export async function POST(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const submissionData = await request.json();
        const result = await createTeamSubmission(params.eventId, params.teamId, submissionData);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create team submission' },
            { status: 500 }
        );
    }
}