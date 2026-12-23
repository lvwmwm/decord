// Module ID: 7227
// Function ID: 7228
// Name: longPressGestureHandlerProps
// Dependencies: [7216, 7214]

// Module 7227 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7216 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
