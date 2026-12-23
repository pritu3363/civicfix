import { FaRoad, FaLightbulb, FaTrashAlt, FaTint, FaTree, FaExclamationTriangle } from "react-icons/fa";

export const CATEGORIES = {
  road: { label: "Road & Potholes", icon: FaRoad, color: "#8a5a35", about: "Craters, cracks and broken speed breakers." },
  light: { label: "Street Lights", icon: FaLightbulb, color: "#b7791f", about: "Dead, flickering or damaged lamps." },
  garbage: { label: "Garbage", icon: FaTrashAlt, color: "#4d7c4a", about: "Overflowing bins and dumped waste." },
  water: { label: "Water & Drainage", icon: FaTint, color: "#2f6f8f", about: "Leaks, blocked drains and flooding." },
  park: { label: "Parks & Trees", icon: FaTree, color: "#3f6b3a", about: "Fallen branches and neglected gardens." },
  other: { label: "Other", icon: FaExclamationTriangle, color: "#a4483a", about: "Anything else troubling your lane." },
};

export const STATUSES = ["Reported", "In Progress", "Resolved"];

// Sample reports (made up) so the site is not empty on first run
export const SEED = [
  { id: "s1", title: "Deep pothole near the bus stand", category: "road", area: "Station Road", lat: 23.0225, lng: 72.5714, status: "In Progress", votes: 42, description: "Two-wheelers are swerving to avoid it, especially at night.", author: "Sample user", date: "2026-12-18", comments: [{ author: "Sample neighbour", text: "I saw this too. Please fix soon." }] },
  { id: "s2", title: "Street light not working for a week", category: "light", area: "Green Park Lane", lat: 23.0338, lng: 72.585, status: "Reported", votes: 27, description: "The whole corner is dark after 7 pm.", author: "Sample user", date: "2026-12-20", comments: [] },
  { id: "s3", title: "Garbage piling up beside the market", category: "garbage", area: "Old Market", lat: 23.0258, lng: 72.5873, status: "Reported", votes: 61, description: "The bin is overflowing and it smells bad.", author: "Sample user", date: "2026-12-21", comments: [] },
  { id: "s4", title: "Water pipe leaking on the footpath", category: "water", area: "Lake View", lat: 23.0121, lng: 72.56, status: "Resolved", votes: 19, description: "Clean water was wasted all day.", author: "Sample user", date: "2026-12-10", comments: [] },
];
