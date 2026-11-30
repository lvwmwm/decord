// Module ID: 5330
// Function ID: 5331
// Name: tapGestureHandlerProps
// Dependencies: [5331, 5329]

// Module 5330 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 5331 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
