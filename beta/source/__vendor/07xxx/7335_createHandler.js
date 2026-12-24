// Module ID: 7335
// Function ID: 7336
// Name: createHandler
// Dependencies: [7214, 7212]

// Module 7335 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7212 */;
import createHandler from "createHandler" /* 7214 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
