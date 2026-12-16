// Module ID: 7007
// Function ID: 7008
// Name: longPressGestureHandlerProps
// Dependencies: [6996, 6994]

// Module 7007 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 6996 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
