import { NextResponse } from 'next/server';
import { updateThinkID } from '@/lib/user/db';

export async function PUT(
    request: Request,
    { params }: { params: { userId: string } }
) {
    try {
        const body = await request.json();
        await updateThinkID(params.userId, body);
        return NextResponse.json({ message: 'ThinkID updated successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to update ThinkID' },
            { status: 500 }
        );
    }
}
