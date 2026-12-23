// Module ID: 7338
// Function ID: 7339
// Name: createHandler
// Dependencies: [7216, 7214]

// Module 7338 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7214 */;
import createHandler from "createHandler" /* 7216 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
