// Module ID: 7132
// Function ID: 7133
// Name: flingGestureHandlerProps
// Dependencies: [7118, 7116]

// Module 7132 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7118 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
