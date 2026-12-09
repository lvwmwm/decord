// Module ID: 5368
// Function ID: 5369
// Name: native
// Dependencies: [2, 5369, 5370, 5371, 5226]

// Module 5368 (native)
import themes from "themes" /* 5226 */;
import getNodeText from "getNodeText" /* 5369 */;
import mergeProps from "mergeProps" /* 5370 */;
import useFocus from "useFocus" /* 5371 */;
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
