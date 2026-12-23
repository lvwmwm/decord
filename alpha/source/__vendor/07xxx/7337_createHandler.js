// Module ID: 7337
// Function ID: 7338
// Name: createHandler
// Dependencies: [7216, 7214]

// Module 7337 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7214 */;
import createHandler from "createHandler" /* 7216 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
