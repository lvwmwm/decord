// Module ID: 5402
// Function ID: 5403
// Name: flingGestureHandlerProps
// Dependencies: [5388, 5386]

// Module 5402 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 5388 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
