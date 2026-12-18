// Module ID: 7160
// Function ID: 7161
// Name: flingGestureHandlerProps
// Dependencies: [7146, 7144]

// Module 7160 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7146 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
