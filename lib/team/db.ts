import { MongoClient, ObjectId } from 'mongodb';
import { Team, TeamMember } from '@/types/team';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const client = new MongoClient(uri);
const dbName = 'ThinkEvents';

async function getEventsCollection() {
    await client.connect();
    return client.db(dbName).collection('Events');
}

// Add a new team to an event
export async function createTeam(eventId: string, teamData: Omit<Team, '_id' | 'createdAt' | 'updatedAt'>) {
    try {
        if (!teamData ) {
            throw new Error('Team name is required');
        }

        const collection = await getEventsCollection();
        const newTeam = {
            createdAt: new Date(),
            updatedAt: new Date(),
            status: true, // Add default value for status
            teamName: teamData.teamName || '', // Ensure teamName is provided
            teamCode: teamData.teamCode || '', // Ensure teamCode is provided
            members: teamData.members || [], // Ensure members is provided
            project: teamData.project || {}, // Ensure project is provided
            eventId: eventId, // Ensure eventId is provided
            createdBy: teamData.createdBy || '' // Ensure createdBy is provided
        };

        // Generate a new ObjectId for the team
        const teamId = new ObjectId();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId) },
            { 
            $push: {
                teams: { ...newTeam, _id: teamId }
            }as any,
            $set: {
                updatedAt: new Date()
            }
            }
        );
        console.log('Team created:', result);
        return { success: true, teamId: teamId.toString(), teamData:teamData}; 
    } catch (error) {
        console.error('Error creating team:', error);
        throw error;
    }
}

// Get all teams from an event
export async function getAllTeams(eventId: string) {
    try {
        const collection = await getEventsCollection();
        const event = await collection.findOne(
            { _id: new ObjectId(eventId) },
            { projection: { 'teams': 1} }
        );

        if (!event || !event.teams) {
            return [];
        }

        // Return all teams with their IDs
        return event.teams;
    } catch (error) {
        console.error('Error getting teams:', error);
        throw error;
    }
}

// Get a specific team from an event
export async function getTeamById(eventId: string, teamId: string) {
    try {
        const collection = await getEventsCollection();
        // Use MongoDB's aggregation to directly find the specific team within the array
        const result = await collection.aggregate([
            { $match: { _id: new ObjectId(eventId) } },
            { $unwind: "$teams" },
            { $match: { "teams._id": new ObjectId(teamId) } },
            { $replaceRoot: { newRoot: "$teams" } }
        ]).toArray();

        // Return the first (and should be only) matching team, or null if not found
        return result.length > 0 ? result[0] : null;
    } catch (error) {
        console.error('Error getting team:', error);
        throw error;
    }
}

// Update a team in an event
// Update a team's information in an event
// Parameters:
// - eventId: The ID of the event containing the team
// - teamId: The ID of the team to update
// - updateData: Partial team data containing fields to update
export async function updateTeam(eventId: string, teamId: string, updateData: Partial<Team>) {
    try {
        const collection = await getEventsCollection();

        // Convert updateData object into MongoDB update format
        // Creates an object with keys in the format "teams.$[team].fieldName"
        const updateFields = Object.entries(updateData).reduce((acc, [key, value]) => ({
            ...acc,
            [`teams.$[team].${key}`]: value
        }), {});

        // Update the team document
        // Uses arrayFilters to identify the specific team within the teams array
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId) },
            {
                $set: {
                    ...updateFields,
                    'teams.$[team].updatedAt': new Date() // Always update the updatedAt timestamp
                }
            },
            {
                arrayFilters: [{ 'team._id': new ObjectId(teamId) }] // Filter to match specific team
            }
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error updating team:', error);
        throw error;
    }
}

// Delete a team from an event
export async function deleteTeam(eventId: string, teamId: string) {
    try {
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId) },
            {
                $pull: { teams: { _id: new ObjectId(teamId) } } as any,
                $set: { updatedAt: new Date() }
            }
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error deleting team:', error);
        throw error;
    }
}

// Remove a user from a team in an event
export async function removeUserFromTeam(eventId: string, teamId: string, userId: string) {
    try {
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId), 'teams._id': new ObjectId(teamId) },
            {
                // the as any is a workaround for a TypeScript bug
                $pull: { [`teams.$.members`]: { thinkId: userId } } as any,
                $set: { 
                    [`teams.$.updatedAt`]: new Date()
                }
            }
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error removing user from team:', error);
        throw error;
    }
}

// Add a user to a team in an event
export async function addUserToTeam(eventId: string, teamId: string, member: TeamMember) {
    try {
        console.log('Member added addedusertoteam:', member);
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId), 'teams._id': new ObjectId(teamId) },
            {
                $push: { 'teams.$.members': member } as any,
                $set: { 'teams.$.updatedAt': new Date() }
            }
        );
        console.log('Member added:', result);
        return { 
            success: result.modifiedCount > 0, 
            modifiedCount: result.modifiedCount,
        };
    } catch (error) {
        console.error('Error adding user to team:', error);
        throw error;
    }
}


// Create or update a team's project
export async function updateTeamProject(eventId: string, teamId: string, projectData: any) {
    try {
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId), 'teams._id': new ObjectId(teamId) },
            {
                $set: {
                    'teams.$.project': projectData,
                    'teams.$.updatedAt': new Date()
                }
            },
            {
                arrayFilters: [{ 'team._id': new ObjectId(teamId) }]
            }
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error updating team project:', error);
        throw error;
    }
}

// Create or update a team's submission
export async function updateTeamSubmission(eventId: string, teamId: string, submissionData: any) {
    try {
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId), 'teams._id': new ObjectId(teamId) },
            {
                $set: {
                    'teams.$.project.submission': submissionData,
                    'teams.$.submitted': true,
                    'teams.$.updatedAt': new Date()
                }
            },
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error updating team submission:', error);
        throw error;
    }
}

// Create a team's project
export async function createTeamProject(eventId: string, teamId: string, projectData: any) {
    try {
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId), 'teams._id': new ObjectId(teamId) },
            {
                $set: {
                    'teams.$.project': {
                        ...projectData,
                        createdAt: new Date(),
                        
                    },
                    'teams.$.updatedAt': new Date()
                }
            }
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error creating team project:', error);
        throw error;
    }
}

// Create a team's submission
export async function createTeamSubmission(eventId: string, teamId: string, submissionData: any) {
    try {
        const collection = await getEventsCollection();
        const result = await collection.updateOne(
            { _id: new ObjectId(eventId), 'teams._id': new ObjectId(teamId) },
            {
                $set: {
                    'teams.$.project.submission': {
                        ...submissionData,
                        createdAt: new Date()
                    },
                    'teams.$.submitted': true,
                    'teams.$.updatedAt': new Date()
                }
            },
        );
        return { success: true, modifiedCount: result.modifiedCount };
    } catch (error) {
        console.error('Error creating team submission:', error);
        throw error;
    }
}

// Get a team's project
export async function getTeamProject(eventId: string, teamId: string) {
    try {
        const collection = await getEventsCollection();
        const event = await collection.findOne(
            { 
                _id: new ObjectId(eventId),
                'teams._id': new ObjectId(teamId)
            },
            { projection: { 'teams.$': 1 } }
        );
        return event?.teams?.[0]?.project;
    } catch (error) {
        console.error('Error getting team project:', error);
        throw error;
    }
}