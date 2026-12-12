// Module ID: 7172
// Function ID: 7173
// Name: createHandler
// Dependencies: [7051, 7049]

// Module 7172 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7049 */;
import createHandler from "createHandler" /* 7051 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
