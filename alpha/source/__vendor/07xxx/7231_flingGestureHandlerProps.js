// Module ID: 7231
// Function ID: 7232
// Name: flingGestureHandlerProps
// Dependencies: [7217, 7215]

// Module 7231 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7217 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
