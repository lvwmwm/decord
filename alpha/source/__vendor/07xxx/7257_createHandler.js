// Module ID: 7257
// Function ID: 7258
// Name: createHandler
// Dependencies: [7136, 7134]

// Module 7257 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7134 */;
import createHandler from "createHandler" /* 7136 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
