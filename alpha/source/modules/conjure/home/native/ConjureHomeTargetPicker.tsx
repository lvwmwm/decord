// Module ID: 11549
// Function ID: 11550
// Name: ConjureHomeTargetPicker
// Dependencies: [19, 17, 21, 575, 5398, 11550, 1114, 4499, 11357, 5835, 11558, 7035, 11284, 6874, 5926, 9365, 11376, 2]
// Exports: default

// Module 11549 (ConjureHomeTargetPicker)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import UserIcon2 from "UserIcon" /* 11284 */;
import conjureTarget from "conjureTarget" /* 11357 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 11558 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let react = react_mod;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const CONJURE_HOME_TARGET_SHEET = "CONJURE_HOME_TARGET_SHEET";
const rect = { top: nativeDefault.space.PX_6, bottom: nativeDefault.space.PX_6, left: 0, right: 0 };
let createStyles = createStyles_mod;
let obj = { pill: obj2, personalIcon: size, unselectedPill: obj3, guildIcon: obj4, label: { flexShrink: 1 }, chevron: obj5 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, maxWidth: nativeDefault.space.PX_192, minHeight: nativeDefault.space.PX_32, padding: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.sm };
createStyles = createStyles.createStyles;
size = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center" };
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj4 = { borderRadius: nativeDefault.radii.xs };
obj5 = { marginStart: -nativeDefault.space.PX_4 };
let closure_9 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeTargetPicker.tsx");

export default function ConjureHomeTargetPicker(target) {
  let ChevronSmallDownIcon;
  let UserIcon;
  let items2;
  let items3;
  let label;
  let obj3;
  let obj7;
  target = target.target;
  const onChange = target.onChange;
  let placeholder = target.placeholder;
  let found;
  let guilds = target.guilds;
  const tmp = closure_9();
  guilds = onChange(guilds[5])(guilds);
  let intl = target(guilds[6]).intl;
  const stringResult = intl.string(onChange(guilds[7]).UPLaGM);
  react = stringResult;
  if (placeholder == null) {
    const intl2 = tmp4(tmp3[6]).intl;
    placeholder = intl2.string(tmp2(tmp3[7]).AP5DwF);
  }
  let tmp6 = null;
  if (null != target) {
    tmp6 = null;
    if (target !== target(guilds[8]).CONJURE_TARGET_USER) {
      found = guilds.find((id) => id.id === target);
      if (found == null) {
        found = null;
      }
      tmp6 = found;
    }
  }
  found = tmp6;
  if (null != target) {
    let name;
    if (tmp6 != null) {
      name = tmp6.name;
    }
    if (name == null) {
      name = stringResult;
    }
    placeholder = name;
  }
  const intl3 = tmp4(tmp3[6]).intl;
  const formatToPlainStringResult = intl3.formatToPlainString(onChange(guilds[7]).Lyx6pW, { name: placeholder });
  let id;
  let tmp11 = react;
  const tmp10 = null != onChange && guilds.length > 0;
  const useCallback = react.useCallback;
  if (tmp6 != null) {
    id = tmp6.id;
  }
  const items = [id, onChange, guilds, target, stringResult];
  let tmp14 = null;
  const callback = useCallback(() => {
    let TableRowIcon;
    let id;
    let intl;
    let obj;
    let obj3;
    let obj4;
    let tmp11;
    if (null != onChange) {
      const obj2 = { key: CONJURE_HOME_TARGET_SHEET, stackingBehavior: "stack", content: hasOwnProperty(tmp11, obj3) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      obj3 = {
        sheetKey: CONJURE_HOME_TARGET_SHEET,
        title: intl.string(_modDef4499.NyVn6T),
        guilds,
        selectedGuildId: id,
        onPick(id) {
            return onChange(id.id);
          },
        otherOption: obj
      };
      ActionSheetActionCreators;
      tmp11 = ConjureServerPickerSheetDefault;
      intl = intl4.intl;
      id = undefined;
      if (found != null) {
        id = found.id;
      }
      if (id == null) {
        id = null;
      }
      obj = {
        label,
        icon: hasOwnProperty(TableRowIcon, obj4),
        selected: target === conjureTarget.CONJURE_TARGET_USER,
        onPick() {
            return onChange(target(arr[8]).CONJURE_TARGET_USER);
          }
      };
      obj4 = { IconComponent: UserIcon2.UserIcon };
      TableRowIcon = tmp5(7035).TableRowIcon;
      showActionSheet(obj2);
    }
  }, items);
  if (null != target) {
    let tmp17;
    if (null != tmp6) {
      let obj2 = { guild: tmp6, size: target(tmp3[13]).GuildIconSizes.XSMALL_20, selected: false, style: tmp.guildIcon };
      const tmp2Result = onChange(guilds[13]);
      tmp17 = closure_5(tmp2Result, obj2);
    } else {
      let obj = { style: tmp.personalIcon, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_5(UserIcon, obj3) };
      obj3 = { size: "xxs", color: tmp2(tmp3[3]).colors.ICON_SUBTLE, accessible: false };
      UserIcon = tmp4(tmp3[12]).UserIcon;
      tmp17 = closure_5(found, obj);
    }
    tmp14 = tmp17;
  }
  if (tmp10) {
    const items1 = [tmp.pill, ];
    let unselectedPill;
    const PressableScale = tmp4(tmp3[15]).PressableScale;
    const tmp24 = closure_6;
    if (null == target) {
      unselectedPill = tmp.unselectedPill;
    }
    let obj4 = { scaleAmountInPx: 4, style: items1, hitSlop: rect, onPress: callback, accessibilityRole: "button", accessibilityLabel: formatToPlainStringResult, children: items2 };
    items1[1] = unselectedPill;
    items2 = [tmp14, , ];
    let str = "text-subtle";
    const Text = tmp4(tmp3[14]).Text;
    if (null == target) {
      str = "text-strong";
    }
    const obj5 = { variant: "body-sm/medium", color: str, lineClamp: 1, style: tmp.label, children: placeholder };
    items2[1] = closure_5(Text, obj5);
    const obj6 = { style: tmp.chevron, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_5(ChevronSmallDownIcon, obj7) };
    ChevronSmallDownIcon = tmp4(tmp3[16]).ChevronSmallDownIcon;
    const colors = tmp2(tmp3[3]).colors;
    obj7 = { size: "xxs", color: null == target ? colors.ICON_DEFAULT : colors.ICON_SUBTLE, accessible: false };
    items2[2] = closure_5(found, obj6);
    return tmp24(PressableScale, obj4);
  } else {
    const obj8 = { style: tmp.pill, accessible: true, accessibilityLabel: formatToPlainStringResult, children: items3 };
    items3 = [tmp14, ];
    const obj9 = { variant: "body-sm/medium", color: "text-subtle", lineClamp: 1, style: tmp.label, children: placeholder };
    items3[1] = closure_5(target(guilds[14]).Text, obj9);
    return closure_6(found, obj8);
  }
};
