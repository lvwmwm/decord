// Module ID: 7036
// Function ID: 7037
// Name: nativeViewGestureHandlerProps
// Dependencies: [7018, 7020]

// Module 7036 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7020 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
