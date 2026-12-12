// Module ID: 5404
// Function ID: 5405
// Name: native
// Dependencies: [2, 5405, 5406, 5407, 5266]

// Module 5404 (native)
import themes from "themes" /* 5266 */;
import getNodeText from "getNodeText" /* 5405 */;
import mergeProps from "mergeProps" /* 5406 */;
import useFocus from "useFocus" /* 5407 */;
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
