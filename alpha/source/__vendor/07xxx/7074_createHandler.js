// Module ID: 7074
// Function ID: 7075
// Name: createHandler
// Dependencies: [6953, 6951]

// Module 7074 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6951 */;
import createHandler from "createHandler" /* 6953 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
