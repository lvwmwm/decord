// Module ID: 7142
// Function ID: 7143
// Name: createHandler
// Dependencies: [7020, 7018]

// Module 7142 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7018 */;
import createHandler from "createHandler" /* 7020 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
