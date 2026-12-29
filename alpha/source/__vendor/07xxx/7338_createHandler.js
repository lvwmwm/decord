// Module ID: 7338
// Function ID: 7339
// Name: createHandler
// Dependencies: [7217, 7215]

// Module 7338 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7215 */;
import createHandler from "createHandler" /* 7217 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
