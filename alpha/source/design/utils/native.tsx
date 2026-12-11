// Module ID: 5402
// Function ID: 5403
// Name: native
// Dependencies: [2, 5403, 5404, 5405, 5260]

// Module 5402 (native)
import themes from "themes" /* 5260 */;
import getNodeText from "getNodeText" /* 5403 */;
import mergeProps from "mergeProps" /* 5404 */;
import useFocus from "useFocus" /* 5405 */;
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
