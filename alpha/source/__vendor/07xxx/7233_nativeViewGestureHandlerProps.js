// Module ID: 7233
// Function ID: 7234
// Name: nativeViewGestureHandlerProps
// Dependencies: [7215, 7217]

// Module 7233 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7217 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
