// Module ID: 7114
// Function ID: 7115
// Name: createHandler
// Dependencies: [6993, 6991]

// Module 7114 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6991 */;
import createHandler from "createHandler" /* 6993 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
