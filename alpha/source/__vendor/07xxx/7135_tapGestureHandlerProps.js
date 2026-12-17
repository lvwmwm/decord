// Module ID: 7135
// Function ID: 7136
// Name: tapGestureHandlerProps
// Dependencies: [7136, 7134]

// Module 7135 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7136 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
