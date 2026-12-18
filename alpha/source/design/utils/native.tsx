// Module ID: 5461
// Function ID: 5462
// Name: native
// Dependencies: [2, 5462, 5463, 5464, 5349]

// Module 5461 (native)
import themes from "themes" /* 5349 */;
import getNodeText from "getNodeText" /* 5462 */;
import mergeProps from "mergeProps" /* 5463 */;
import useFocus from "useFocus" /* 5464 */;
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
