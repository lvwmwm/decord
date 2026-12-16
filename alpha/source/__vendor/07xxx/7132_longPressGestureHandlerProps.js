// Module ID: 7132
// Function ID: 7133
// Name: longPressGestureHandlerProps
// Dependencies: [7121, 7119]

// Module 7132 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7121 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
