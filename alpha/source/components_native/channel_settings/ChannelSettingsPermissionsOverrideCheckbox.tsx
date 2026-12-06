// Module ID: 19579
// Function ID: 19580
// Name: ChannelSettingsPermissionsOverrideCheckbox
// Dependencies: [19, 17, 21, 575, 5186, 5123, 1113, 11623, 8746, 19580, 5248, 2]

// Module 19579 (ChannelSettingsPermissionsOverrideCheckbox)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import PermissionUtils from "PermissionUtils" /* 5123 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
let obj3;
let obj4;
let obj5;
function OverrideOption(type) {
  let accessibilityState;
  let colors;
  let colors2;
  let colors3;
  let found;
  let hitSlop;
  let onPress;
  let permissionTitle;
  let stringResult;
  let tmp4Result;
  type = type.type;
  const selected = type.selected;
  const styles = type.styles;
  const tmp = type;
  ({ permissionTitle, hitSlop, onPress } = type);
  const obj = type(styles[10]);
  const radioA11yNative = obj.useRadioA11yNative({ selected });
  const tmp4 = jsx;
  items = [permissionTitle, ];
  const obj2 = {
    accessibilityRole: radioA11yNative.accessibilityRole,
    accessibilityLabel: found.join(", "),
    accessibilityState,
    hitSlop,
    style(pressed) {
      let tmp7;
      if (!selected) {
        let iconWrapper;
        if (!pressed.pressed) {
          iconWrapper = styles.iconWrapper;
        }
        return iconWrapper;
      }
      if (PermissionUtils.DENY === type) {
        tmp7 = tmp ? tmp4.denySelected : tmp4.denyActive;
      } else if (PermissionUtils.ALLOW === type) {
        tmp7 = tmp ? tmp4.allowSelected : tmp4.allowActive;
      } else if (PermissionUtils.PASSTHROUGH === type) {
        tmp7 = tmp ? tmp4.passthroughSelected : tmp4.passthroughActive;
      }
      items = [tmp7, styles.iconWrapper];
      iconWrapper = items;
    },
    onPress,
    children: tmp4Result
  };
  accessibilityState = radioA11yNative.accessibilityState;
  const tmp5 = closure_3;
  if (type(styles[5]).DENY === type) {
    const intl2 = tmp(tmp2[6]).intl;
    stringResult = intl2.string(tmp(tmp2[6]).t["6639O5"]);
  } else if (tmp(styles[5]).ALLOW === type) {
    const intl = tmp(tmp2[6]).intl;
    stringResult = intl.string(tmp(tmp2[6]).t.RzDfSk);
  } else if (tmp(styles[5]).PASSTHROUGH === type) {
    const intl3 = tmp(tmp2[6]).intl;
    stringResult = intl3.string(tmp(tmp2[6]).t.ujC3ZS);
  }
  items[1] = stringResult;
  found = items.filter(Boolean);
  if (tmp(styles[5]).DENY === type) {
    const obj3 = { size: "sm", style: styles.icon, color: selected ? colors2.WHITE : colors2.ICON_FEEDBACK_CRITICAL };
    const DenyIcon = tmp(tmp2[7]).DenyIcon;
    colors2 = selected(tmp2[3]).colors;
    tmp4Result = tmp4(DenyIcon, obj3);
  } else if (tmp(styles[5]).ALLOW === type) {
    const obj4 = { size: "sm", style: styles.icon, color: selected ? colors.WHITE : colors.ICON_FEEDBACK_POSITIVE };
    const CheckmarkLargeBoldIcon = tmp(tmp2[8]).CheckmarkLargeBoldIcon;
    colors = selected(tmp2[3]).colors;
    tmp4Result = tmp4(CheckmarkLargeBoldIcon, obj4);
  } else {
    tmp4Result = null;
    if (tmp(styles[5]).PASSTHROUGH === type) {
      const obj5 = { size: "sm", style: styles.icon, color: selected ? colors3.WHITE : colors3.INTERACTIVE_TEXT_DEFAULT };
      const SlashIcon = tmp(tmp2[9]).SlashIcon;
      colors3 = selected(tmp2[3]).colors;
      tmp4Result = tmp4(SlashIcon, obj5);
    }
  }
  return tmp4(tmp5, obj2);
}
({ Pressable: c3, View: closure_4 } = react_native);
const jsx = Fragment.jsx;
const PX_4 = nativeDefault.space.PX_4;
const md = nativeDefault.radii.md;
const rect = { top: PX_4, right: PX_4 / 2, bottom: PX_4, left: PX_4 };
let closure_6 = Object.freeze(rect);
const rect1 = { top: PX_4, right: PX_4 / 2, bottom: PX_4, left: PX_4 / 2 };
let closure_7 = Object.freeze(rect1);
const rect2 = { top: PX_4, right: PX_4, bottom: PX_4, left: PX_4 / 2 };
let closure_8 = Object.freeze(rect2);
let createStyles = createStyles_mod;
let obj = { ternaryCheckBox: obj2, iconWrapper: { borderRadius: md - PX_4, marginHorizontal: PX_4 / 2, justifyContent: "center", height: "100%" }, icon: obj3, denyActive: obj4, denySelected: obj5, allowActive: { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE }, allowSelected: { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_POSITIVE }, passthroughSelected: { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_SELECTED }, passthroughActive: { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER }, disabled: { opacity: 0.3 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: md, height: nativeDefault.space.PX_32, paddingVertical: PX_4, paddingHorizontal: PX_4 / 2, flexDirection: "row" };
createStyles = createStyles.createStyles;
obj3 = { marginHorizontal: nativeDefault.space.PX_8 };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
obj5 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_CRITICAL, borderRadius: nativeDefault.radii.sm - 2 };
({ backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE });
({ backgroundColor: nativeDefault.colors.ICON_FEEDBACK_POSITIVE });
({ backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_SELECTED });
({ backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER });
let closure_9 = createStyles(obj);
let items = [PermissionUtils.DENY, PermissionUtils.PASSTHROUGH, PermissionUtils.ALLOW];
const memoResult = react.memo(function ChannelSettingsPermissionsOverrideCheckbox(permissionTitle) {
  let disabled;
  let states;
  let str;
  permissionTitle = permissionTitle.permissionTitle;
  ({ value: importDefault, disabled } = permissionTitle);
  if (disabled === undefined) {
    disabled = false;
  }
  ({ onValueChange: dependencyMap, states } = permissionTitle);
  if (states === undefined) {
    states = items;
  }
  let tmp = closure_9();
  const styles = tmp;
  items = [tmp.ternaryCheckBox, ];
  let disabled2 = disabled;
  let tmp2 = jsx;
  const tmp3 = styles;
  if (disabled) {
    disabled2 = tmp.disabled;
  }
  let obj = {
    style: items,
    pointerEvents: str,
    accessibilityRole: "radiogroup",
    accessibilityLabel: permissionTitle,
    children: states.map((type, index) => {
      let tmp4;
      permissionTitle = type;
      const tmp = jsx;
      const obj = {
        permissionTitle,
        type,
        selected: closure_1 === type,
        styles,
        hitSlop: tmp4,
        onPress() {
          if (dependencyMap != null) {
            tmp(type);
          }
        }
      };
      const tmp2 = OverrideOption;
      if (0 === index) {
        tmp4 = closure_1_6;
      } else {
        tmp4 = index === tmp3 - 1 ? closure_1_8 : closure_1_7;
      }
      return tmp(tmp2, obj, "checkbox-" + index);
    })
  };
  items[1] = disabled2;
  str = "auto";
  if (disabled) {
    str = "none";
  }
  return tmp2(tmp3, obj);
});
const result = size.fileFinishedImporting("components_native/channel_settings/ChannelSettingsPermissionsOverrideCheckbox.tsx");

export default memoResult;
