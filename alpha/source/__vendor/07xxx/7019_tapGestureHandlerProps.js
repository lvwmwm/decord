// Module ID: 7019
// Function ID: 7020
// Name: tapGestureHandlerProps
// Dependencies: [7020, 7018]

// Module 7019 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7020 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
