// Module ID: 7032
// Function ID: 7033
// Name: flingGestureHandlerProps
// Dependencies: [7018, 7016]

// Module 7032 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7018 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
