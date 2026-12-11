// Module ID: 7064
// Function ID: 7065
// Name: flingGestureHandlerProps
// Dependencies: [7050, 7048]

// Module 7064 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7050 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
