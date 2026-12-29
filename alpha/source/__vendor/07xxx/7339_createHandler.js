// Module ID: 7339
// Function ID: 7340
// Name: createHandler
// Dependencies: [7217, 7215]

// Module 7339 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7215 */;
import createHandler from "createHandler" /* 7217 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
