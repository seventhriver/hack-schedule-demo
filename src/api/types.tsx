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
      longitude: number;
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

export const DisplayEventTypes: EventType[] = [
  "MEAL",
  "SPEAKER",
  "WORKSHOP",
  "MINIEVENT",
  "QNA",
  "OTHER"
];

export const eventColorMap: Record<EventType, string> = {
  MEAL: "#facc15",
  SPEAKER: "#22d3ee",
  WORKSHOP: "#0cd00cff",
  MINIEVENT: "#f472b6",
  QNA: "#a855f7",
  MEETING: "#ffffff",
  STAFFSHIFT: "#ffffff",
  OTHER: "#f472b6"
};
