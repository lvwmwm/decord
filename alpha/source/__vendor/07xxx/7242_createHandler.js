// Module ID: 7242
// Function ID: 7243
// Name: createHandler
// Dependencies: [7121, 7119]

// Module 7242 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7119 */;
import createHandler from "createHandler" /* 7121 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
