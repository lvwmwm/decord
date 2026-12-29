// Module ID: 7884
// Function ID: 7885
// Name: getIconColorOnRoleColor
// Dependencies: [575, 7885, 2]
// Exports: getIconColorOnRoleColor

// Module 7884 (getIconColorOnRoleColor)
import nativeDefault from "native" /* 575 */;
import getHigherContrastColor from "getHigherContrastColor" /* 7885 */;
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
