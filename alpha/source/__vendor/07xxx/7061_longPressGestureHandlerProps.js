// Module ID: 7061
// Function ID: 7062
// Name: longPressGestureHandlerProps
// Dependencies: [7050, 7048]

// Module 7061 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7050 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
