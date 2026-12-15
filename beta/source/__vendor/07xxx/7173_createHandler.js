// Module ID: 7173
// Function ID: 7174
// Name: createHandler
// Dependencies: [7051, 7049]

// Module 7173 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7049 */;
import createHandler from "createHandler" /* 7051 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
