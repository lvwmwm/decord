// Module ID: 7157
// Function ID: 7158
// Name: longPressGestureHandlerProps
// Dependencies: [7146, 7144]

// Module 7157 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7146 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
