// Module ID: 7134
// Function ID: 7135
// Name: nativeViewGestureHandlerProps
// Dependencies: [7116, 7118]

// Module 7134 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7118 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
