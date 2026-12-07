// Module ID: 7005
// Function ID: 7006
// Name: longPressGestureHandlerProps
// Dependencies: [6994, 6992]

// Module 7005 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 6994 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
