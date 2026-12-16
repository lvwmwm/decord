// Module ID: 5470
// Function ID: 5471
// Name: native
// Dependencies: [2, 5471, 5472, 5473, 5332]

// Module 5470 (native)
import themes from "themes" /* 5332 */;
import getNodeText from "getNodeText" /* 5471 */;
import mergeProps from "mergeProps" /* 5472 */;
import useFocus from "useFocus" /* 5473 */;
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
