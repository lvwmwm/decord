// Module ID: 7243
// Function ID: 7244
// Name: createHandler
// Dependencies: [7121, 7119]

// Module 7243 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7119 */;
import createHandler from "createHandler" /* 7121 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
