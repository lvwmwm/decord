// Module ID: 7129
// Function ID: 7130
// Name: longPressGestureHandlerProps
// Dependencies: [7118, 7116]

// Module 7129 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7118 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
