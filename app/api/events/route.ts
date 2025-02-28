import { NextResponse } from "next/server"
import {  getAllEvents } from "@/lib/event/db"
import { createEvent } from "@/lib/event/db";
import { EventData } from "@/types/event";

export async function GET(request: Request) {
    try {
        const events: EventData[] = await getAllEvents();
        
        if (!events) {
            return NextResponse.json({ error: 'No events found' }, { status: 404 });
        }

        return NextResponse.json(events);
    } catch (error) {
        console.error('Error fetching events:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}


export async function POST(request: Request) {
    try {
        const eventData: EventData = await request.json();
        const newEvent = await createEvent(eventData);

        if (!newEvent) {
            return NextResponse.json({ error: 'Failed to create event' }, { status: 400 });
        }

        return NextResponse.json(newEvent, { status: 201 });
    } catch (error) {
        console.error('Error creating event:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

