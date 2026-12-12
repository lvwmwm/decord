// Module ID: 7065
// Function ID: 7066
// Name: flingGestureHandlerProps
// Dependencies: [7051, 7049]

// Module 7065 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7051 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
