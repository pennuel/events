import { userEvent } from "@/types/user";


const USER_EVENTS_KEY = 'user_event_data';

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


/**
 * Get all stored user event data
 */
export const getUserEventData = (): userEvent[] => {
    if (typeof window === 'undefined') {
        return [];
    }
    
    try {
        const storedData = localStorage.getItem(USER_EVENTS_KEY);
        return storedData ? JSON.parse(storedData) : [];
    } catch (error) {
        console.error('Failed to get user event data:', error);
        return [];
    }
};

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

export const userEventStorage = {
    getUserEventData,
    storeUserEvent,

    clearAllUserEvents,
}