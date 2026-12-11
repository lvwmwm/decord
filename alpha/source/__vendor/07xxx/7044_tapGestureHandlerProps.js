// Module ID: 7044
// Function ID: 7045
// Name: tapGestureHandlerProps
// Dependencies: [7045, 7043]

// Module 7044 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7045 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
