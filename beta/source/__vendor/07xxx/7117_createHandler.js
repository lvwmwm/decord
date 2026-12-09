// Module ID: 7117
// Function ID: 7118
// Name: createHandler
// Dependencies: [6996, 6994]

// Module 7117 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6994 */;
import createHandler from "createHandler" /* 6996 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
