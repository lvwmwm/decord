// Module ID: 7120
// Function ID: 7121
// Name: tapGestureHandlerProps
// Dependencies: [7121, 7119]

// Module 7120 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7121 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
