// Module ID: 5509
// Function ID: 5510
// Name: createHandler
// Dependencies: [5388, 5386]

// Module 5509 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5386 */;
import createHandler from "createHandler" /* 5388 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
