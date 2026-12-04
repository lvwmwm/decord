// Module ID: 7017
// Function ID: 7018
// Name: tapGestureHandlerProps
// Dependencies: [7018, 7016]

// Module 7017 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7018 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
