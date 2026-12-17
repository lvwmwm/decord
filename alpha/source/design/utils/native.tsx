// Module ID: 5476
// Function ID: 5477
// Name: native
// Dependencies: [2, 5477, 5478, 5479, 5337]

// Module 5476 (native)
import themes from "themes" /* 5337 */;
import getNodeText from "getNodeText" /* 5477 */;
import mergeProps from "mergeProps" /* 5478 */;
import useFocus from "useFocus" /* 5479 */;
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
