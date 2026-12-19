// Module ID: 5433
// Function ID: 5434
// Name: native
// Dependencies: [2, 5434, 5435, 5436, 5321]

// Module 5433 (native)
import themes from "themes" /* 5321 */;
import getNodeText from "getNodeText" /* 5434 */;
import mergeProps from "mergeProps" /* 5435 */;
import useFocus from "useFocus" /* 5436 */;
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
