// Module ID: 7213
// Function ID: 7214
// Name: tapGestureHandlerProps
// Dependencies: [7214, 7212]

// Module 7213 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7214 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
