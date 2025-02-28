import {  userEvent } from '@/types/user';




const USER_EVENTS_KEY = 'user_event_data';

/**
 * Get all stored user event data
 */
export const getUserHackathonEventData = () => {
    if (typeof window === 'undefined') {
        return [];
    }
    
    try {
        const storedData = localStorage.getItem(USER_EVENTS_KEY);
        return storedData ? JSON.parse(storedData) : null;
    } catch (error) {
        console.error('Failed to get user event data:', error);
        return [];
    }
};


/**
 * Store a new user event (supports API data)
 */
export const storeUserEvent = (userevent:userEvent): void => {

    
    try {
        // Store in localStorage
        localStorage.setItem(USER_EVENTS_KEY, JSON.stringify(userevent));
    } catch (error) {
        console.error('Failed to store user event:', error);
        throw new Error('Failed to store event data');
    }
};

// /**
//  * Delete a specific user event by ID
//  */
// export const deleteUserEvent = (eventId: string): boolean => {
//     try {
//         const currentEvents = getUserEventData();
//         const updatedEvents = currentEvents.filter(event => event.id !== eventId);
        
//         if (currentEvents.length === updatedEvents.length) {
//             return false; // No event was deleted
//         }
        
//         localStorage.setItem(USER_EVENTS_KEY, JSON.stringify(updatedEvents));
//         return true;
//     } catch (error) {
//         console.error('Failed to delete user event:', error);
//         return false;
//     }
// };

/**
 * Clear all user event data
 */
export const clearAllUserEvents = (): void => {
    try {
        localStorage.removeItem(USER_EVENTS_KEY);
    } catch (error) {
        console.error('Failed to clear user events:', error);
    }
};



export const userEventHackathonStorage = {
    getUserHackathonEventData,
    storeUserEvent,
    // deleteUserEvent,
    clearAllUserEvents,
}