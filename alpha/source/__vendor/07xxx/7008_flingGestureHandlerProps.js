// Module ID: 7008
// Function ID: 7009
// Name: flingGestureHandlerProps
// Dependencies: [6994, 6992]

// Module 7008 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 6994 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
