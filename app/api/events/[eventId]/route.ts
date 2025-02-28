import { NextResponse } from "next/server"
import { getEvent, updateEvent, createEvent } from "@/lib/event/db"
import { IEvent } from "@/types/event"  // Update this import based on your actual Event type location

export async function GET(
  request: Request,
  { params }: { params: { eventId: string } }
) {
  try {
    const event: IEvent | null = await getEvent(params.eventId) as IEvent;
    
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    }

    return NextResponse.json(event);

  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}



export async function POST(request: Request) {
  try {
    
    const body = await request.json() as IEvent;
    const event: IEvent = await createEvent(body);
    return NextResponse.json(event, { status: 201 });

  } catch (error) {
    console.error
      ('Error creating event:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
