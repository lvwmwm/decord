// Module ID: 11013
// Function ID: 11014
// Name: RoleLabel
// Dependencies: [19, 17, 5190, 21, 5189, 504, 8411, 1188, 5711, 2]
// Exports: RoleLabel

// Module 11013 (RoleLabel)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import enhanced_role_colors_EnhancedRoleColorUtils from "enhanced_role_colors/EnhancedRoleColorUtils" /* 8411 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let closure_6 = createStyles.createStyles({ container: { display: "flex", flexDirection: "row" }, roleDot: { marginRight: 4 } });
const result = size.fileFinishedImporting("design/void/RoleLabel/native/RoleLabel.tsx");

export function RoleLabel(name) {
  let color;
  let colors;
  let guildId;
  let items1;
  let roleStyle;
  let tmp16;
  ({ color, colors, guildId } = name);
  name = name.name;
  const tmp = closure_6();
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => roleStyle.roleStyle);
  const obj2 = enhanced_role_colors_EnhancedRoleColorUtils;
  const processColorStringsArray = obj2.useProcessColorStringsArray(colors);
  const obj3 = enhanced_role_colors_EnhancedRoleColorUtils;
  const isRoleStyleAndRoleColorsEligibleForERC = obj3.useIsRoleStyleAndRoleColorsEligibleForERC(guildId, undefined, stateFromStores, processColorStringsArray);
  const tmp7 = "username" !== stateFromStores || null == color || isRoleStyleAndRoleColorsEligibleForERC;
  let tmp12 = "dot" === stateFromStores;
  const obj5 = { style: tmp.container, children: items1 };
  const tmp10 = hasOwnProperty;
  const tmp11 = View;
  if (tmp12) {
    tmp12 = null != color;
  }
  if (tmp12) {
    const obj6 = { guildId, color, colors, containerStyles: tmp.roleDot };
    tmp12 = React3(tmp2(1188).RoleDot, obj6);
  }
  items1 = [tmp12, ];
  const obj7 = { variant: "heading-sm/semibold", color: "mobile-text-heading-primary", style: {}, maxFontSizeMultiplier: 2, gradientColors: tmp16, children: name };
  tmp16 = undefined;
  const Text = tmp2(5711).Text;
  const tmp15 = React3;
  if (isRoleStyleAndRoleColorsEligibleForERC) {
    tmp16 = processColorStringsArray;
  }
  items1[1] = tmp15(Text, obj7);
  return tmp10(tmp11, obj5);
}
