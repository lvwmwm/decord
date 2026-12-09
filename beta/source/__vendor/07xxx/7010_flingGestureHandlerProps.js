// Module ID: 7010
// Function ID: 7011
// Name: flingGestureHandlerProps
// Dependencies: [6996, 6994]

// Module 7010 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 6996 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
