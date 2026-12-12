// Module ID: 7067
// Function ID: 7068
// Name: nativeViewGestureHandlerProps
// Dependencies: [7049, 7051]

// Module 7067 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7051 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
