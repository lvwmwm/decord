// Module ID: 5345
// Function ID: 5346
// Name: flingGestureHandlerProps
// Dependencies: [5331, 5329]

// Module 5345 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 5331 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
