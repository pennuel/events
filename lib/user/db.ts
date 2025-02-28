import { Team } from '@/types/team';
import { userEvent } from '@/types/user';
import { MongoClient, Collection } from 'mongodb';
import { cache } from 'react';

interface EventData {
    eventId: string;
    data : Record<string, any>[];
}



interface DbResponse{
    success: boolean;
}

interface User {
    _id: string; // MongoDB document ID
    ThinkID: Record<string, any>;
    Events: EventData[];
}



// Improved connection management with caching
const getMongoClient = cache(async () => {
    const client = new MongoClient(process.env.MONGODB_URI!);
    await client.connect();
    return client;
});

// Get MongoDB collection with improved connection handling
async function getUserCollection(): Promise<Collection<User>> {
    const client = await getMongoClient();
    return client.db('ThinkEvents').collection<User>('User');
}

// Add or update ThinkID data
export async function updateThinkID(userId: string, thinkIDData: Record<string, any>): Promise<void> {
    const collection = await getUserCollection();
    await collection.updateOne(
        { _id: userId },
        { $set: { ThinkID: thinkIDData } }
    );
}

// Add event to user's events list
export async function addEvent(userId: string, eventId: string): Promise<void> {
    const collection = await getUserCollection();

    await collection.updateOne(
        { _id: userId },
        { $addToSet: { Events: { eventId, data: [] } } }
    );
}

// Remove event from user's events list
export async function removeEvent(userId: string, eventId: string): Promise<void> {
    const collection = await getUserCollection();
    await collection.updateOne(
        { _id: userId },
        { $pull: { Events: { eventId } } }
    );
}


// Update event data for a user
export async function updateEventData(userId: string, eventId: string, data: Record<string, any>[]): Promise<void> {
    const collection = await getUserCollection();
    await collection.updateOne(
        { _id: userId, "Events.eventId": eventId },
        { $set: { "Events.$.data": data } }
    );
}





// Check if user is registered for an event and return raw event data
export async function getUserEventDetails(userId: string, eventId: string): Promise<{ isRegistered: boolean, eventId: string, data: Record<string, any>[] }> {
    const collection = await getUserCollection();
    const user = await collection.findOne(
        { _id: userId, "Events.eventId": eventId },
        { projection: { "Events.$": 1 } }
    );

    if (!user || !user.Events[0]) {
        return { 
            isRegistered: false, 
            eventId: eventId, 
            data: [] 
        };
    }

    return {
        isRegistered: true,
        eventId: eventId,
        data: user.Events[0].data || []
    };
}




// Add a new user
export async function addUser(userId: string, thinkIDData: Record<string, any>): Promise<DbResponse> {
    const collection = await getUserCollection();
    const addUserAdd = await collection.insertOne({
        _id: userId,
        ThinkID: thinkIDData,
        Events: []
    });
    if (!addUserAdd) {
        throw new Error('Failed to add user');
    }
    return {success: true};
}

// Delete a user
export async function deleteUser(userId: string): Promise<void> {
    const collection = await getUserCollection();
    await collection.deleteOne({ _id: userId });
}

// Get user data
export async function getUser(userId: string): Promise<User | null> {
    const collection = await getUserCollection();
    return await collection.findOne({ _id: userId });
}

// Get all events for a user
export async function getUserEvents(userId: string): Promise<EventData[]> {
    const collection = await getUserCollection();
    const user = await collection.findOne({ _id: userId });
    return user?.Events || [];
}

// Check if user exists
export async function userExists(userId: string): Promise<boolean> {
    const collection = await getUserCollection();
    const user = await collection.findOne({ _id: userId });
    return !!user;
}







/**
 *          Hackathon specific user functions
 * 
 */
// Remove team ID from an event's data
export async function removeEventTeam(userId: string, eventId: string): Promise<void> {
    const collection = await getUserCollection();
    // First, get the current event data
    // const user = await collection.findOne(
    //   { _id: userId, "Events.eventId": eventId },
    //   { projection: { "Events.$": 1 } }
    // );
    // console.log('user', user);
    
    // if (user && user.Events[0]) {
    //   // Filter out any items that have a teamId property
    //   const updatedData = user.Events[0].data.filter(item => !('team' in item));
      
    //   console.log('updatedData', updatedData);
    //   // Update with the filtered data
    //   await collection.updateOne(
    //     { _id: userId, "Events.eventId": eventId },
    //     { $set: { "Events.$.data": updatedData } }
    //   );
    // }
    
    

    // if (user && user.Events[0]) {
    //     // If there's team data in the first element, set its team value to empty
    //     if (user.Events[0].data[0] && 'team' in user.Events[0].data[0]) {
           
    //     }
    // }


    //find the event in the user's events array
    // Update with the specific team data structure
    // First get the user's current event data
    const user = await collection.findOne(
        { _id: userId, "Events.eventId": eventId },
        { projection: { "Events.$": 1 } }
    );
    
    if (user && user.Events[0]) {
        // Filter out any objects with teamId from the data array
        const updatedData = user.Events[0].data.filter(item => !('teamId' in item));
        
        // Update the event data with the filtered array
        const data =await collection.updateOne(
            { _id: userId, "Events.eventId": eventId },
            { $set: { "Events.$.data": updatedData } }
        );
        
        console.log('data', data);
    }
    
}

// // // Add or update team ID for an event
// export async function updateEventTeam(userId: string, eventId: string, teamId: string): Promise<void> {
//     const collection = await getUserCollection();
//     await collection.updateOne(
//         { _id: userId, "Events.eventId": eventId },  // find document matching these conditions
//         { $set: { "Events.$.teamId": teamId } }      // update operation
//     );
// }