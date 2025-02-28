export type User = {
    userId: string;
    thinkIDData: Record<string, any>;
    events: Array<any>; // or you can specify a more specific event type if available
};


export type userEvent = {
    isRegistered: boolean;
    eventId: string;
    data: Record<string, any>;
};