// Module ID: 7117
// Function ID: 7118
// Name: tapGestureHandlerProps
// Dependencies: [7118, 7116]

// Module 7117 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7118 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
