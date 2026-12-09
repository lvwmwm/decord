// Module ID: 5266
// Function ID: 5267
// Name: native
// Dependencies: [2, 5267, 5268, 5269, 5123]

// Module 5266 (native)
import themes from "themes" /* 5123 */;
import getNodeText from "getNodeText" /* 5267 */;
import mergeProps from "mergeProps" /* 5268 */;
import useFocus from "useFocus" /* 5269 */;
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
