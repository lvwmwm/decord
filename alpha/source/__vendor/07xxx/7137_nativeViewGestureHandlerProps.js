// Module ID: 7137
// Function ID: 7138
// Name: nativeViewGestureHandlerProps
// Dependencies: [7119, 7121]

// Module 7137 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7121 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
