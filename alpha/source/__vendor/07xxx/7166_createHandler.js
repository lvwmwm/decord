// Module ID: 7166
// Function ID: 7167
// Name: createHandler
// Dependencies: [7045, 7043]

// Module 7166 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7043 */;
import createHandler from "createHandler" /* 7045 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
