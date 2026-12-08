// Module ID: 5354
// Function ID: 5355
// Name: native
// Dependencies: [2, 5355, 5356, 5357, 5211]

// Module 5354 (native)
import themes from "themes" /* 5211 */;
import getNodeText from "getNodeText" /* 5355 */;
import mergeProps from "mergeProps" /* 5356 */;
import useFocus from "useFocus" /* 5357 */;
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
