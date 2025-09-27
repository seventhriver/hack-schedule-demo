export type Event = {
    eventId: string;
    name: string;
    description: string;
    startTime: number;
    endTime: number;
    locations: [
        {
            description: string;
            latitude: number;
            longitude: number
        }
    ];
    sponsor: string;
    eventType: EventType;
    points: 10;
    isStaff: boolean;
    isPrivate: boolean;
    isAsync: boolean;
    isPro: boolean;
    displayOnStaffCheckIn: boolean;
    mapImageUrl: string;
    exp: number;
};

export type EventType =
    | "MEAL"
    | "SPEAKER"
    | "WORKSHOP"
    | "MINIEVENT"
    | "QNA"
    | "MEETING"
    | "STAFFSHIFT"
    | "OTHER";