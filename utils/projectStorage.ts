/**
 * Project storage utility for managing team user data in local storage
 */

import { Project } from "@/types/team";





const PROJECT_STORAGE_KEY = 'event-team-project-data';

/**
 * Save team data to local storage
 * @param teamData - The team data to save
 */
export function saveProjectData(teamData: Project): void {
    try {
        localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(teamData));
    } catch (error) {
        console.error('Failed to save team data to local storage:', error);
    }
}


/**
 * Get team data from local storage
 * @returns The stored team data or null if not found
 */
export function getProjectData(): Project | null {
    try {
        const data = localStorage.getItem(PROJECT_STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to get team data from local storage:', error);
        return null;
    }
}


/**
 * Clear all team data from storage
 */
export function clearProjectData(): void {
    try {
        localStorage.removeItem(PROJECT_STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear team data:', error);
    }
}

export const projectStorage = {
    saveProjectData,
    getProjectData,
    clearProjectData,
}