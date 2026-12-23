// Module ID: 5530
// Function ID: 5531
// Name: native
// Dependencies: [2, 5531, 5532, 5533, 5418]

// Module 5530 (native)
import themes from "themes" /* 5418 */;
import getNodeText from "getNodeText" /* 5531 */;
import mergeProps from "mergeProps" /* 5532 */;
import useFocus from "useFocus" /* 5533 */;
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
