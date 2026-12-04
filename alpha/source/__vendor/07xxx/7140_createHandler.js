// Module ID: 7140
// Function ID: 7141
// Name: createHandler
// Dependencies: [7018, 7016]

// Module 7140 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7016 */;
import createHandler from "createHandler" /* 7018 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
