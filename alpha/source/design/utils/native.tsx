// Module ID: 5319
// Function ID: 5320
// Name: native
// Dependencies: [2, 5320, 5321, 5322, 5176]

// Module 5319 (native)
import themes from "themes" /* 5176 */;
import getNodeText from "getNodeText" /* 5320 */;
import mergeProps from "mergeProps" /* 5321 */;
import useFocus from "useFocus" /* 5322 */;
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
