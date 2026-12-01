// Module ID: 5452
// Function ID: 5453
// Name: createHandler
// Dependencies: [5331, 5329]

// Module 5452 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5329 */;
import createHandler from "createHandler" /* 5331 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
