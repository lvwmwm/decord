// Module ID: 6993
// Function ID: 6994
// Name: tapGestureHandlerProps
// Dependencies: [6994, 6992]

// Module 6993 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 6994 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
