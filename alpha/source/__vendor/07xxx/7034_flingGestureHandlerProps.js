// Module ID: 7034
// Function ID: 7035
// Name: flingGestureHandlerProps
// Dependencies: [7020, 7018]

// Module 7034 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7020 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
