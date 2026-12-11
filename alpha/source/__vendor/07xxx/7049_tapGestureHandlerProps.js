// Module ID: 7049
// Function ID: 7050
// Name: tapGestureHandlerProps
// Dependencies: [7050, 7048]

// Module 7049 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7050 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
