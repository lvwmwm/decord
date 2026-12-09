// Module ID: 7132
// Function ID: 7133
// Name: createHandler
// Dependencies: [7011, 7009]

// Module 7132 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7009 */;
import createHandler from "createHandler" /* 7011 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
