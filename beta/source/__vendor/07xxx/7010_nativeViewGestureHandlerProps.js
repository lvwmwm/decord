// Module ID: 7010
// Function ID: 7011
// Name: nativeViewGestureHandlerProps
// Dependencies: [6992, 6994]

// Module 7010 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 6994 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
