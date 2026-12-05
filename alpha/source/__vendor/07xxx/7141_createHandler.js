// Module ID: 7141
// Function ID: 7142
// Name: createHandler
// Dependencies: [7020, 7018]

// Module 7141 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7018 */;
import createHandler from "createHandler" /* 7020 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
