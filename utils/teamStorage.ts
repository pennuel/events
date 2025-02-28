/**
 * Team storage utility for managing team user data in local storage
 */

import { Team } from "@/types/team";

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    email?: string;
    avatar?: string;
    // Add other properties as needed
}



const TEAM_STORAGE_KEY = 'event-team-data';

/**
 * Save team data to local storage
 * @param teamData - The team data to save
 */
export function saveTeamData(teamData: Team): void {
    try {
        localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(teamData));
    } catch (error) {
        console.error('Failed to save team data to local storage:', error);
    }
}


/**
 * Get team data from local storage
 * @returns The stored team data or null if not found
 */
export function getTeamData(): Team | null {
    try {
        const data = localStorage.getItem(TEAM_STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to get team data from local storage:', error);
        return null;
    }
}

export function deleteTeamData(): void {
    try {
        localStorage.removeItem(TEAM_STORAGE_KEY);
    } catch (error) {
        console.error('Failed to delete team data from local storage:', error);
    }
}

// /**
//  * Update existing team data in local storage
//  * @param updater - Function to update the team data
//  * @returns The updated team data or null if operation failed
//  */
// export function updateTeamData(updater: (currentData: TeamData) => TeamData): TeamData | null {
//     try {
//         const currentData = getTeamData();
//         if (!currentData) return null;
        
//         const updatedData = updater(currentData);
//         saveTeamData({
//             ...updatedData,
//             updatedAt: Date.now()
//         });
        
//         return updatedData;
//     } catch (error) {
//         console.error('Failed to update team data:', error);
//         return null;
//     }
// }


// /**
//  * Add a new member to the team
//  * @param member - The team member to add
//  * @returns True if successful, false otherwise
//  */
// export function addTeamMember(member: TeamMember): boolean {
//     try {
//         return !!updateTeamData(currentData => ({
//             ...currentData,
//             members: [...currentData.members, member]
//         }));
//     } catch (error) {
//         console.error('Failed to add team member:', error);
//         return false;
//     }
// }

// /**
//  * Remove a team member by ID
//  * @param memberId - The ID of the member to remove
//  * @returns True if successful, false otherwise
//  */
// export function removeTeamMember(memberId: string): boolean {
//     try {
//         return !!updateTeamData(currentData => ({
//             ...currentData,
//             members: currentData.members.filter(member => member.id !== memberId)
//         }));
//     } catch (error) {
//         console.error('Failed to remove team member:', error);
//         return false;
//     }
// }

/**
 * Clear all team data from storage
 */
export function clearTeamData(): void {
    try {
        localStorage.removeItem(TEAM_STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear team data:', error);
    }
}

export const teamStorage = {
    saveTeamData,
    deleteTeamData,
    getTeamData,
    clearTeamData,
}