// Module ID: 7115
// Function ID: 7116
// Name: createHandler
// Dependencies: [6994, 6992]

// Module 7115 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6992 */;
import createHandler from "createHandler" /* 6994 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
