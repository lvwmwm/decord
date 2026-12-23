// Module ID: 8915
// Function ID: 8916
// Name: CollectiblesOptionTile
// Dependencies: [19, 17, 21, 5398, 575, 6985, 1114, 8916, 5432, 1258, 5836, 5837, 7031, 2]
// Exports: CollectiblesOptionTile

// Module 8915 (CollectiblesOptionTile)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5837 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let rect;
let size;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { tile: obj2, border: rect, selectedBorder: obj3, badge: size, badgeFill: obj4 };
obj2 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm, overflow: "hidden" };
createStyles = createStyles.createStyles;
rect = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.sm };
obj3 = { borderWidth: 2, borderColor: nativeDefault.colors.BORDER_FOCUS };
size = { position: "absolute", top: -4, right: -4, width: 24, height: 24, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderRadius: nativeDefault.radii.round };
obj4 = { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, borderRadius: nativeDefault.radii.round };
let closure_7 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesOptionTile.tsx");

export function CollectiblesOptionTile(onSelect) {
  let accessibilityRole;
  let accessibilityState;
  let children;
  let imageDescription;
  let intl;
  let intl2;
  let isSelected;
  let items2;
  let items3;
  let items5;
  let name;
  let obj7;
  let obj8;
  ({ size, isSelected } = onSelect);
  onSelect = onSelect.onSelect;
  const badge = onSelect.badge;
  ({ name, imageDescription, children } = onSelect);
  let tmp = closure_7();
  let obj = isSelected(5432);
  const radioA11yNative = obj.useRadioA11yNative({ selected: isSelected });
  let tmp5;
  ({ accessibilityRole, accessibilityState } = radioA11yNative);
  if (null != badge) {
    let tmp6;
    if ("locked" === badge) {
      const obj2 = { icon: isSelected(6985).LockIcon, label: intl.string(isSelected(1114).t.Ac5fm1) };
      intl = tmp2(1114).intl;
      tmp6 = obj2;
    } else if ("nitro" === badge) {
      const obj3 = { icon: isSelected(8916).NitroWheelIcon, label: intl2.string(isSelected(1114).t.X3Ekj8) };
      intl2 = tmp2(1114).intl;
      tmp6 = obj3;
    }
    tmp5 = tmp6;
  }
  const items = [name, , ];
  let label;
  if (tmp5 != null) {
    label = tmp5.label;
  }
  items[1] = label;
  items[2] = imageDescription;
  const found = items.filter(tmp2(1258).isNotNullish);
  let icon;
  const joined = found.join(", ");
  if (tmp5 != null) {
    icon = tmp5.icon;
  }
  const items1 = [isSelected, onSelect];
  const obj4 = { style: { width: size, height: size }, children: items5 };
  const callback = react.useCallback(() => {
    const tmp = isSelected;
    if (!tmp) {
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
      onSelect();
    }
  }, items1);
  const obj5 = { onPress: callback, accessibilityRole, accessibilityState, accessibilityLabel: joined, style: items2, children: items3 };
  items2 = [tmp.tile, { width: size, height: size }];
  items3 = [children, ];
  const items4 = [tmp.border, ];
  let selectedBorder = null;
  const PressableHighlight = tmp2(7031).PressableHighlight;
  if (isSelected) {
    selectedBorder = tmp.selectedBorder;
  }
  items4[1] = selectedBorder;
  items3[1] = closure_5(View, { style: items4, pointerEvents: "none" });
  items5 = [closure_6(PressableHighlight, obj5), ];
  let tmp13Result = null;
  if (null != icon) {
    const obj6 = { style: tmp.badge, pointerEvents: "none", children: closure_5(View, obj7) };
    obj7 = { style: tmp.badgeFill, children: closure_5(icon, obj8) };
    obj8 = { size: "xs", color: onSelect(575).colors.ICON_DEFAULT };
    tmp13Result = tmp13(tmp12, obj6);
  }
  items5[1] = tmp13Result;
  return closure_6(View, obj4);
}
