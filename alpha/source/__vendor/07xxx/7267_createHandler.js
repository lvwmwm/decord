// Module ID: 7267
// Function ID: 7268
// Name: createHandler
// Dependencies: [7146, 7144]

// Module 7267 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7144 */;
import createHandler from "createHandler" /* 7146 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
