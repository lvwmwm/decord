// Module ID: 7336
// Function ID: 7337
// Name: createHandler
// Dependencies: [7214, 7212]

// Module 7336 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7212 */;
import createHandler from "createHandler" /* 7214 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
