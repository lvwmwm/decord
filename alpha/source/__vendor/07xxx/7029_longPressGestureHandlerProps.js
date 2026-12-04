// Module ID: 7029
// Function ID: 7030
// Name: longPressGestureHandlerProps
// Dependencies: [7018, 7016]

// Module 7029 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7018 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
