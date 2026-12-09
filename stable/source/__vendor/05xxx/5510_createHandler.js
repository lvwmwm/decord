// Module ID: 5510
// Function ID: 5511
// Name: createHandler
// Dependencies: [5388, 5386]

// Module 5510 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5386 */;
import createHandler from "createHandler" /* 5388 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
