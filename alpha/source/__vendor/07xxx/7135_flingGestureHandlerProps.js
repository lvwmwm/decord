// Module ID: 7135
// Function ID: 7136
// Name: flingGestureHandlerProps
// Dependencies: [7121, 7119]

// Module 7135 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7121 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
