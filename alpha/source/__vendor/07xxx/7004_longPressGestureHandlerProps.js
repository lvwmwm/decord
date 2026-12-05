// Module ID: 7004
// Function ID: 7005
// Name: longPressGestureHandlerProps
// Dependencies: [6993, 6991]

// Module 7004 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 6993 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
