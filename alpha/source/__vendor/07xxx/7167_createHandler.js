// Module ID: 7167
// Function ID: 7168
// Name: createHandler
// Dependencies: [7045, 7043]

// Module 7167 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7043 */;
import createHandler from "createHandler" /* 7045 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
