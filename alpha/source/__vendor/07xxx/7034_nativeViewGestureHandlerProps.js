// Module ID: 7034
// Function ID: 7035
// Name: nativeViewGestureHandlerProps
// Dependencies: [7016, 7018]

// Module 7034 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7018 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
