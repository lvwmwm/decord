// Module ID: 5347
// Function ID: 5348
// Name: nativeViewGestureHandlerProps
// Dependencies: [5329, 5331]

// Module 5347 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 5331 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
