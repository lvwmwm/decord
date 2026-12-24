// Module ID: 7883
// Function ID: 7884
// Name: getIconColorOnRoleColor
// Dependencies: [575, 7884, 2]
// Exports: getIconColorOnRoleColor

// Module 7883 (getIconColorOnRoleColor)
import nativeDefault from "native" /* 575 */;
import getHigherContrastColor from "getHigherContrastColor" /* 7884 */;
import size from "module_2" /* 2 */;

const WHITE = nativeDefault.unsafe_rawColors.WHITE;
const PRIMARY_630 = nativeDefault.unsafe_rawColors.PRIMARY_630;
const result = size.fileFinishedImporting("modules/roles/native/getIconColorOnRoleColor.tsx");

export function getIconColorOnRoleColor(colorString) {
  let items;
  const obj2 = { backgroundColor: colorString, colors: items };
  items = [WHITE, PRIMARY_630];
  const obj = getHigherContrastColor;
  return obj.getHigherContrastColor(obj2);
}
