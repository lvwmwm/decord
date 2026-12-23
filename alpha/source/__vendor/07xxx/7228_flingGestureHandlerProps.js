// Module ID: 7228
// Function ID: 7229
// Name: flingGestureHandlerProps
// Dependencies: [7214, 7212]

// Module 7228 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7214 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
