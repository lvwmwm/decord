// Module ID: 5383
// Function ID: 5384
// Name: native
// Dependencies: [2, 5384, 5385, 5386, 5240]

// Module 5383 (native)
import themes from "themes" /* 5240 */;
import getNodeText from "getNodeText" /* 5384 */;
import mergeProps from "mergeProps" /* 5385 */;
import useFocus from "useFocus" /* 5386 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/utils/native.tsx");
const getNodeText_export = getNodeText.getNodeText;
const mergeProps_export = mergeProps.mergeProps;
const useFocus_export = useFocus.useFocus;

export { getNodeText_export as getNodeText };
export const chainCallbacks = mergeProps.chainCallbacks;
export { mergeProps_export as mergeProps };
export const mergeRefs = mergeProps.mergeRefs;
export { useFocus_export as useFocus };
export const isThemeLight = themes.isThemeLight;
export const isThemeDark = themes.isThemeDark;
