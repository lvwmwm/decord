// Module ID: 5532
// Function ID: 5533
// Name: native
// Dependencies: [2, 5533, 5534, 5535, 5420]

// Module 5532 (native)
import themes from "themes" /* 5420 */;
import getNodeText from "getNodeText" /* 5533 */;
import mergeProps from "mergeProps" /* 5534 */;
import useFocus from "useFocus" /* 5535 */;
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
