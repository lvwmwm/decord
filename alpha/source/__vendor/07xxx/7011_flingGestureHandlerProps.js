// Module ID: 7011
// Function ID: 7012
// Name: flingGestureHandlerProps
// Dependencies: [6997, 6995]

// Module 7011 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 6997 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
