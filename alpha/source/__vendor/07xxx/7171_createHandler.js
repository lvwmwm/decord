// Module ID: 7171
// Function ID: 7172
// Name: createHandler
// Dependencies: [7050, 7048]

// Module 7171 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7048 */;
import createHandler from "createHandler" /* 7050 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
