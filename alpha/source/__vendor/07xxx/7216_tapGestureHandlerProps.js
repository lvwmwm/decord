// Module ID: 7216
// Function ID: 7217
// Name: tapGestureHandlerProps
// Dependencies: [7217, 7215]

// Module 7216 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7217 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
