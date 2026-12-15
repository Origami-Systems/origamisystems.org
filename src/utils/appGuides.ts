export type GuideIcon =
    | "trophy"
    | "swords"
    | "megaphone"
    | "calendar"
    | "users"
    | "qr"
    | "clipboard"
    | "hourglass"
    | "link"
    | "gauge"
    | "list"
    | "timer"
    | "monitor"
    | "upload"
    | "columns"
    | "school"
    | "heart"
    | "church"
    | "building"
    | "trophyCup"
    | "mic";

export interface Audience {
    title: string;
    icon: GuideIcon;
    text: string;
    examples: string[];
}

export interface FeatureSection {
    heading: string;
    body: string;
    points?: string[];
}

export interface Feature {
    slug: string;
    title: string;
    icon: GuideIcon;
    summary: string;
    sections: FeatureSection[];
}

export interface AppGuide {
    id: "signups" | "shows";
    name: string;
    accent: string;
    image: string;
    homeHref: string;
    homeExternal: boolean;
    openHref?: string;
    soon: boolean;
    whoHeading: string;
    whoLede: string;
    audiences: Audience[];
    notFor: string[];
    features: Feature[];
}

export const appGuides: AppGuide[] = [
    {
        id: "signups",
        name: "The Signups App",
        accent: "var(--signups-app)",
        image: "/icons/signups/light/square@3x.png",
        homeHref: "/signups",
        homeExternal: false,
        openHref: "https://signups.origamisystems.org",
        soon: false,
        whoHeading: "For anyone filling slots.",
        whoLede:
            "If you have ever sent a spreadsheet around to find out who is bringing what, The Signups App is for you.",
        audiences: [
            {
                title: "Teachers and school staff",
                icon: "school",
                text: "Schedule parent conferences, find field trip chaperones, and fill classroom volunteer spots without a long email thread.",
                examples: [
                    "Parent-teacher conferences",
                    "Field trip chaperones",
                    "Classroom helpers",
                ],
            },
            {
                title: "Parent groups and PTAs",
                icon: "users",
                text: "Run bake sales, book fairs, and fun runs with clear shifts and limits, so every job is covered.",
                examples: ["Book fair shifts", "Bake sale items", "Fun run volunteers"],
            },
            {
                title: "Churches and community groups",
                icon: "church",
                text: "Organize meal trains, nursery rotations, and event setup, and let people sign up without an account.",
                examples: ["Meal trains", "Nursery rotation", "Potlucks"],
            },
            {
                title: "Coaches and club leaders",
                icon: "trophyCup",
                text: "Fill snack schedules, drivers, and practice slots, and see who is coming at a glance.",
                examples: ["Snack schedule", "Carpool drivers", "Practice times"],
            },
        ],
        notFor: [
            "Selling tickets or taking payments.",
            "Long surveys or quizzes. The Questions App is planned for that.",
        ],
        features: [
            {
                slug: "slots",
                title: "Sections and slots",
                icon: "clipboard",
                summary:
                    "Organize a signup into sections and slots with their own dates, times, and places.",
                sections: [
                    {
                        heading: "Sections keep big events readable",
                        body: "Group slots into sections like Setup, Ticket booth, and Cleanup. Participants scan a short list instead of one long column.",
                    },
                    {
                        heading: "Each slot has its own details",
                        body: "Give each slot a date, start and end time, and location, so people know exactly where to be and when.",
                    },
                    {
                        heading: "See your form as you build it",
                        body: "The builder shows a live preview of the public form next to the editor. Pick a header theme so your signup is easy to recognize.",
                    },
                ],
            },
            {
                slug: "capacity",
                title: "Capacity and waitlists",
                icon: "hourglass",
                summary:
                    "Cap each slot, watch open spots update, and let people wait when a slot fills.",
                sections: [
                    {
                        heading: "Limits on every slot",
                        body: "Set how many people a slot needs. Open spots count down as people sign up, and a full slot stops taking signups.",
                    },
                    {
                        heading: "Waitlists",
                        body: "When a slot is full, people can join its waitlist instead of being turned away. They can leave the waitlist at any time.",
                    },
                    {
                        heading: "Easy cancellations",
                        body: "Participants can cancel their own signup from a link, which frees the spot for someone else.",
                    },
                ],
            },
            {
                slug: "sharing",
                title: "Sharing and access",
                icon: "link",
                summary:
                    "Share one link, a QR code, or embed the form on your own website.",
                sections: [
                    {
                        heading: "One public link",
                        body: "Every signup gets a link you can send by email, text, or newsletter.",
                    },
                    {
                        heading: "QR codes",
                        body: "Download or print a QR code for a flyer or a sign at the door.",
                    },
                    {
                        heading: "Embed on your site",
                        body: "Copy the embed code to put the signup form right on your school or group's website.",
                    },
                    {
                        heading: "Signups without an account",
                        body: "Turn on “Allow signups without an account” so guests can join with their name and email address. Or keep it to people signed in with an Origami Systems account.",
                    },
                    {
                        heading: "Share with co-organizers",
                        body: "Share a signup with other organizers. It appears in their Shared with me list so they can help manage it.",
                    },
                ],
            },
            {
                slug: "dashboard",
                title: "Organizer dashboard",
                icon: "gauge",
                summary:
                    "See progress by section, find participants, and manage the list in one place.",
                sections: [
                    {
                        heading: "Progress at a glance",
                        body: "The dashboard shows how full each section is, which slots need attention, and what is coming up next.",
                    },
                    {
                        heading: "Find a participant",
                        body: "Search across every slot in a signup to see who signed up for what, and manage participants from the same page.",
                    },
                    {
                        heading: "Notifications",
                        body: "Choose whether to get a push notification when people sign up, so you do not have to keep checking.",
                    },
                ],
            },
        ],
    },
    {
        id: "shows",
        name: "The Shows App",
        accent: "var(--shows-app)",
        image: "/icons/shows/light/icon-square@3x.png",
        homeHref: "/shows",
        homeExternal: false,
        soon: true,
        whoHeading: "For the people behind live events.",
        whoLede:
            "The Shows App is for teams that plan a schedule, run it live, and need everyone on the same page while it happens.",
        audiences: [
            {
                title: "Event producers and organizers",
                icon: "list",
                text: "Build the run of show, lock fixed times, and see the whole day change when one segment moves.",
                examples: ["Conferences", "Award nights", "Graduations"],
            },
            {
                title: "AV and production crews",
                icon: "columns",
                text: "Audio, lighting, video, and stage crews each see the columns they need and follow cues as the show runs.",
                examples: ["Lighting cues", "Mic assignments", "Video playback"],
            },
            {
                title: "Churches and venues",
                icon: "church",
                text: "Run weekly services or recurring events from templates and series instead of starting over each time.",
                examples: ["Weekly services", "Concert series", "Recurring meetings"],
            },
            {
                title: "Speakers and presenters",
                icon: "mic",
                text: "Upload slides and bios from a private link with no account, then follow a countdown on the stage display.",
                examples: ["Slide uploads", "Confidence monitor", "Stage messages"],
            },
        ],
        notFor: [
            "Selling tickets or managing attendees.",
            "Signing up volunteers for shifts. Use The Signups App for that.",
        ],
        features: [
            {
                slug: "run-of-show",
                title: "Run of show",
                icon: "list",
                summary:
                    "Give each segment a duration and let the start times work themselves out.",
                sections: [
                    {
                        heading: "Times that add up on their own",
                        body: "Enter how long each segment runs and the start times follow. Lock fixed times like lunch so the rest of the schedule works around them.",
                    },
                    {
                        heading: "Columns, tags, and notes",
                        body: "Add custom columns for anything your crew tracks, tag rows, and leave notes and warnings where people will see them.",
                    },
                    {
                        heading: "Templates, series, and history",
                        body: "Start from a template, group recurring shows into a series, and look back through the change history of a show.",
                    },
                ],
            },
            {
                slug: "live",
                title: "Running the show live",
                icon: "timer",
                summary:
                    "Start, pause, and advance cues, and see how far ahead or behind you are.",
                sections: [
                    {
                        heading: "A console for show day",
                        body: "Start the show, advance to the next segment, and pause when you need to. The timer shows elapsed time for the current segment.",
                    },
                    {
                        heading: "Ahead or behind",
                        body: "See right away when a segment runs over or under, and how that moves the rest of the show.",
                    },
                    {
                        heading: "Review afterward",
                        body: "After the run, compare planned and actual timing for each segment to plan the next one better.",
                    },
                ],
            },
            {
                slug: "displays",
                title: "Stage displays",
                icon: "monitor",
                summary:
                    "Countdown clocks and booth messages on any screen, from one link.",
                sections: [
                    {
                        heading: "Any screen works",
                        body: "Open a display link on a monitor, tablet, or phone. No app to install.",
                    },
                    {
                        heading: "Display types",
                        body: "Pick what each screen shows.",
                        points: [
                            "A countdown timer for the current segment",
                            "A confidence screen for speakers",
                            "Messages sent from the booth",
                        ],
                    },
                    {
                        heading: "Know every screen is connected",
                        body: "A health indicator shows which displays are online, so you find a dropped screen before the speaker does.",
                    },
                ],
            },
            {
                slug: "speakers",
                title: "Speaker uploads",
                icon: "upload",
                summary:
                    "Speakers send slides, videos, and bios from a private link, with no account needed.",
                sections: [
                    {
                        heading: "A private link per speaker",
                        body: "Send each speaker their own link. They upload files and fill in the details you ask for without creating an account.",
                    },
                    {
                        heading: "Files where the crew needs them",
                        body: "Uploads are attached to the speaker's segment and kept in the show's asset library, ready for the video operator.",
                    },
                ],
            },
            {
                slug: "crew-views",
                title: "Views for each crew",
                icon: "columns",
                summary:
                    "Audio, lighting, video, and stage crews each see only the columns they need.",
                sections: [
                    {
                        heading: "Less noise for each role",
                        body: "Create a view for each crew with just their columns. The lighting operator does not have to scroll past mic assignments.",
                    },
                    {
                        heading: "Access and booths",
                        body: "Control who can edit the show and who can only follow along, and set up booths for each position.",
                    },
                ],
            },
        ],
    },
];

export function getGuide(id: string) {
    return appGuides.find((guide) => guide.id === id);
}
