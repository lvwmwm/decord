// Module ID: 7056
// Function ID: 7057
// Name: longPressGestureHandlerProps
// Dependencies: [7045, 7043]

// Module 7056 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7045 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
