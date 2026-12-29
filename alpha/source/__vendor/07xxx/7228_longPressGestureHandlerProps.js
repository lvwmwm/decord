// Module ID: 7228
// Function ID: 7229
// Name: longPressGestureHandlerProps
// Dependencies: [7217, 7215]

// Module 7228 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7217 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
