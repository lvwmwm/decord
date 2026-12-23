// Module ID: 7215
// Function ID: 7216
// Name: tapGestureHandlerProps
// Dependencies: [7216, 7214]

// Module 7215 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7216 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
