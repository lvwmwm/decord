// Module ID: 7147
// Function ID: 7148
// Name: longPressGestureHandlerProps
// Dependencies: [7136, 7134]

// Module 7147 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7136 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
