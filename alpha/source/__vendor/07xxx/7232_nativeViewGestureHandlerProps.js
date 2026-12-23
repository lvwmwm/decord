// Module ID: 7232
// Function ID: 7233
// Name: nativeViewGestureHandlerProps
// Dependencies: [7214, 7216]

// Module 7232 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7216 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
