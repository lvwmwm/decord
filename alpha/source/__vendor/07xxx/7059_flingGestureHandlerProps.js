// Module ID: 7059
// Function ID: 7060
// Name: flingGestureHandlerProps
// Dependencies: [7045, 7043]

// Module 7059 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7045 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
