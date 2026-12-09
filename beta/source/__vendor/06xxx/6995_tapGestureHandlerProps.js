// Module ID: 6995
// Function ID: 6996
// Name: tapGestureHandlerProps
// Dependencies: [6996, 6994]

// Module 6995 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 6996 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
