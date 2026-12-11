// Module ID: 7061
// Function ID: 7062
// Name: nativeViewGestureHandlerProps
// Dependencies: [7043, 7045]

// Module 7061 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7045 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
