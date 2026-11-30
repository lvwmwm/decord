// Module ID: 5342
// Function ID: 5343
// Name: longPressGestureHandlerProps
// Dependencies: [5331, 5329]

// Module 5342 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 5331 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
