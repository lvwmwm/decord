// Module ID: 5353
// Function ID: 5354
// Name: native
// Dependencies: [2, 5354, 5355, 5356, 5210]

// Module 5353 (native)
import themes from "themes" /* 5210 */;
import getNodeText from "getNodeText" /* 5354 */;
import mergeProps from "mergeProps" /* 5355 */;
import useFocus from "useFocus" /* 5356 */;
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
