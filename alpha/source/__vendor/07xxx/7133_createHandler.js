// Module ID: 7133
// Function ID: 7134
// Name: createHandler
// Dependencies: [7011, 7009]

// Module 7133 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7009 */;
import createHandler from "createHandler" /* 7011 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
