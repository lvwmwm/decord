// Module ID: 7240
// Function ID: 7241
// Name: createHandler
// Dependencies: [7118, 7116]

// Module 7240 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7116 */;
import createHandler from "createHandler" /* 7118 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
