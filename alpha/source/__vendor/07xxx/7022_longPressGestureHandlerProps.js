// Module ID: 7022
// Function ID: 7023
// Name: longPressGestureHandlerProps
// Dependencies: [7011, 7009]

// Module 7022 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7011 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
