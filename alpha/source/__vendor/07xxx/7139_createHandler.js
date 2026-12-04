// Module ID: 7139
// Function ID: 7140
// Name: createHandler
// Dependencies: [7018, 7016]

// Module 7139 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7016 */;
import createHandler from "createHandler" /* 7018 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
