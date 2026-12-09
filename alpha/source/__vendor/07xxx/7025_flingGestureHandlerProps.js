// Module ID: 7025
// Function ID: 7026
// Name: flingGestureHandlerProps
// Dependencies: [7011, 7009]

// Module 7025 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7011 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
