// Module ID: 5351
// Function ID: 5352
// Name: native
// Dependencies: [2, 5352, 5353, 5354, 5208]

// Module 5351 (native)
import themes from "themes" /* 5208 */;
import getNodeText from "getNodeText" /* 5352 */;
import mergeProps from "mergeProps" /* 5353 */;
import useFocus from "useFocus" /* 5354 */;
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
