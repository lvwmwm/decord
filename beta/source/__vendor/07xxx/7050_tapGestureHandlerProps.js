// Module ID: 7050
// Function ID: 7051
// Name: tapGestureHandlerProps
// Dependencies: [7051, 7049]

// Module 7050 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7051 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
