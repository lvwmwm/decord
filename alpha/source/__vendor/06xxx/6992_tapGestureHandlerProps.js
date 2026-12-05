// Module ID: 6992
// Function ID: 6993
// Name: tapGestureHandlerProps
// Dependencies: [6993, 6991]

// Module 6992 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 6993 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
