// Module ID: 7010
// Function ID: 7011
// Name: tapGestureHandlerProps
// Dependencies: [7011, 7009]

// Module 7010 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7011 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
