// Module ID: 7230
// Function ID: 7231
// Name: flingGestureHandlerProps
// Dependencies: [7216, 7214]

// Module 7230 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7216 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
