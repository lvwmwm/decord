// Module ID: 7075
// Function ID: 7076
// Name: createHandler
// Dependencies: [6953, 6951]

// Module 7075 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6951 */;
import createHandler from "createHandler" /* 6953 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
