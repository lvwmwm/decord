// Module ID: 6964
// Function ID: 6965
// Name: longPressGestureHandlerProps
// Dependencies: [6953, 6951]

// Module 6964 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 6953 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
