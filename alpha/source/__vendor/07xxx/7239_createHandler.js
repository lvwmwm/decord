// Module ID: 7239
// Function ID: 7240
// Name: createHandler
// Dependencies: [7118, 7116]

// Module 7239 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7116 */;
import createHandler from "createHandler" /* 7118 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
