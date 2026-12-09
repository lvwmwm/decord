// Module ID: 7027
// Function ID: 7028
// Name: nativeViewGestureHandlerProps
// Dependencies: [7009, 7011]

// Module 7027 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7011 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
