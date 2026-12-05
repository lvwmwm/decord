// Module ID: 7009
// Function ID: 7010
// Name: nativeViewGestureHandlerProps
// Dependencies: [6991, 6993]

// Module 7009 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 6993 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
