import { NextResponse } from 'next/server';
import { updateTeamProject, createTeamProject, getTeamProject } from '@/lib/team/db';

export async function PUT(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const projectData = await request.json();
        const result = await updateTeamProject(params.eventId, params.teamId, projectData);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update team project' },
//
            { status: 500 }
        );
    }
}


export async function GET(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const result = await getTeamProject(params.eventId, params.teamId);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to get team project' },
            { status: 500 }
        );
    }
}

// export async function DELETE(
//     request: Request,
//     { params }: { params: { eventId: string; teamId: string } }
// ) {
//     try {
//         const result = await deleteTeamProject(params.eventId, params.teamId);
//         return NextResponse.json(result);
//     } catch (error) {
//         return NextResponse.json(
//             { error: 'Failed to delete team project' },
//             { status: 500 }
//         );
//     }
// }

export async function POST(
    request: Request,
    { params }: { params: { eventId: string; teamId: string } }
) {
    try {
        const projectData = await request.json();
        const result = await createTeamProject(params.eventId, params.teamId, projectData);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create team project' },
            { status: 500 }
        );
    }
}