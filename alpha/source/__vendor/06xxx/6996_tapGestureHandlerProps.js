// Module ID: 6996
// Function ID: 6997
// Name: tapGestureHandlerProps
// Dependencies: [6997, 6995]

// Module 6996 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 6997 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
