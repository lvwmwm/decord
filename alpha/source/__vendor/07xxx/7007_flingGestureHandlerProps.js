// Module ID: 7007
// Function ID: 7008
// Name: flingGestureHandlerProps
// Dependencies: [6993, 6991]

// Module 7007 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 6993 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
