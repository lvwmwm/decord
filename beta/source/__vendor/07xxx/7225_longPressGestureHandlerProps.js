// Module ID: 7225
// Function ID: 7226
// Name: longPressGestureHandlerProps
// Dependencies: [7214, 7212]

// Module 7225 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7214 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
