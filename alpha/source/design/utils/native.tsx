// Module ID: 5406
// Function ID: 5407
// Name: native
// Dependencies: [2, 5407, 5408, 5409, 5264]

// Module 5406 (native)
import themes from "themes" /* 5264 */;
import getNodeText from "getNodeText" /* 5407 */;
import mergeProps from "mergeProps" /* 5408 */;
import useFocus from "useFocus" /* 5409 */;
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
