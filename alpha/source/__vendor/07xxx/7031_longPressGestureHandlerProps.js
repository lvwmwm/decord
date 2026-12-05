// Module ID: 7031
// Function ID: 7032
// Name: longPressGestureHandlerProps
// Dependencies: [7020, 7018]

// Module 7031 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7020 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
