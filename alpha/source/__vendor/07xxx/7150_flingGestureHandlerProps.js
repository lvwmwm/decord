// Module ID: 7150
// Function ID: 7151
// Name: flingGestureHandlerProps
// Dependencies: [7136, 7134]

// Module 7150 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7136 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
