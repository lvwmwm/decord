// Module ID: 7066
// Function ID: 7067
// Name: nativeViewGestureHandlerProps
// Dependencies: [7048, 7050]

// Module 7066 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7050 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
