// Module ID: 7152
// Function ID: 7153
// Name: nativeViewGestureHandlerProps
// Dependencies: [7134, 7136]

// Module 7152 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7136 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
