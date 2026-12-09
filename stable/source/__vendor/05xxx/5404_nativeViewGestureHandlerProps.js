// Module ID: 5404
// Function ID: 5405
// Name: nativeViewGestureHandlerProps
// Dependencies: [5386, 5388]

// Module 5404 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 5388 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
