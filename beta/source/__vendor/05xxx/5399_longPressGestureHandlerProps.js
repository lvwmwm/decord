// Module ID: 5399
// Function ID: 5400
// Name: longPressGestureHandlerProps
// Dependencies: [5388, 5386]

// Module 5399 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 5388 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
