import { MongoClient, ObjectId } from "mongodb";
import { EventData, } from "../../types/event";

let client: MongoClient;

async function getClient() {
  if (!client) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI not found in environment variables');
    client = new MongoClient(uri);
    await client.connect();
  }
  return client;
}

export async function getEvent(eventId: string) {
  try {
    console.log("Get event api call")
    const client = await getClient();
    const db = client.db("ThinkEvents");
    const events = db.collection<EventData>("Events");

    console.log(eventId)
    const event = await events.findOne({ _id: new ObjectId(eventId) });

    return event;

  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to fetch event');
  }
}

export async function updateEvent(eventId: string, updateData: Partial<IEvent>) {
  try {
    console.log("update event")
    const client = await getClient();
    const db = client.db("ThinkEvents");
    const events = db.collection<EventData>("Events");

    console.log(events)

    console.log("update event",eventId,updateData)
    const event = await events.findOneAndUpdate(
      { _id: new ObjectId(eventId) },
      { $set: updateData },
      { returnDocument: 'after' }
    );
    
    // return event.value;
  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to update event');
  }
}

export async function createEvent(eventData: EventData) {
  try {
    const client = await getClient();
    const db = client.db("ThinkEvents");
    const events = db.collection<EventData>("Events");

    const result = await events.insertOne(eventData);
    return result.insertedId;

  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to create event');
  }
}


export async function getAllEvents() {
  try {
    const client = await getClient();
    const db = client.db("ThinkEvents");
    const events = db.collection<IEvent>("Events");

    const allEvents = await events.find({}).toArray();
    return allEvents;
  } catch (error) {
    console.error('Database error:', error);
    throw new Error('Failed to fetch events');
  }
}
