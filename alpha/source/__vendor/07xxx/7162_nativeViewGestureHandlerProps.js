// Module ID: 7162
// Function ID: 7163
// Name: nativeViewGestureHandlerProps
// Dependencies: [7144, 7146]

// Module 7162 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7146 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
