// Module ID: 7172
// Function ID: 7173
// Name: createHandler
// Dependencies: [7050, 7048]

// Module 7172 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7048 */;
import createHandler from "createHandler" /* 7050 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
