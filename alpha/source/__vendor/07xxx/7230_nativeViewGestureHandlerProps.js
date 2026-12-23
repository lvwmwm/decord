// Module ID: 7230
// Function ID: 7231
// Name: nativeViewGestureHandlerProps
// Dependencies: [7212, 7214]

// Module 7230 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7214 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
