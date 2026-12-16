// Module ID: 7012
// Function ID: 7013
// Name: nativeViewGestureHandlerProps
// Dependencies: [6994, 6996]

// Module 7012 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 6996 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
