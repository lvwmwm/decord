// Module ID: 6969
// Function ID: 6970
// Name: nativeViewGestureHandlerProps
// Dependencies: [6951, 6953]

// Module 6969 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 6953 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
