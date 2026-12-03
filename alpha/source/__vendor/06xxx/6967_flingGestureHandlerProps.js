// Module ID: 6967
// Function ID: 6968
// Name: flingGestureHandlerProps
// Dependencies: [6953, 6951]

// Module 6967 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 6953 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
