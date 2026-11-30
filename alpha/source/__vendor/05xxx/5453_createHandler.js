// Module ID: 5453
// Function ID: 5454
// Name: createHandler
// Dependencies: [5331, 5329]

// Module 5453 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5329 */;
import createHandler from "createHandler" /* 5331 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
