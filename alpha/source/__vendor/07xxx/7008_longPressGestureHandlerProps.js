// Module ID: 7008
// Function ID: 7009
// Name: longPressGestureHandlerProps
// Dependencies: [6997, 6995]

// Module 7008 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 6997 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
