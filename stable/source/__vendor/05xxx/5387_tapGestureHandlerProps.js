// Module ID: 5387
// Function ID: 5388
// Name: tapGestureHandlerProps
// Dependencies: [5388, 5386]

// Module 5387 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 5388 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
