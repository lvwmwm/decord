// Module ID: 11538
// Function ID: 11539
// Name: ConjureHomeTargetPicker
// Dependencies: [19, 17, 21, 5398, 575, 11539, 1114, 4499, 11353, 5835, 11547, 7035, 11282, 6874, 5926, 9363, 11372, 2]
// Exports: default

// Module 11538 (ConjureHomeTargetPicker)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import UserIcon2 from "UserIcon" /* 11282 */;
import conjureTarget from "conjureTarget" /* 11353 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 11547 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let react = react_mod;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const CONJURE_HOME_TARGET_SHEET = "CONJURE_HOME_TARGET_SHEET";
let createStyles = createStyles_mod;
let obj = { pill: obj2, guildIcon: obj3, label: { flexShrink: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, maxWidth: nativeDefault.space.PX_192, minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { borderRadius: nativeDefault.radii.xs };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeTargetPicker.tsx");

export default function ConjureHomeTargetPicker(target) {
  let items1;
  let items2;
  let label;
  let tmp19Result;
  target = target.target;
  const onChange = target.onChange;
  let placeholder = target.placeholder;
  let found;
  let guilds = target.guilds;
  const tmp = closure_8();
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
    let tmp16;
    if (null != tmp6) {
      let obj2 = { guild: tmp6, size: target(tmp3[13]).GuildIconSizes.XXSMALL, selected: false, style: tmp.guildIcon };
      const tmp2Result = onChange(guilds[13]);
      tmp16 = closure_5(tmp2Result, obj2);
    } else {
      let obj = { size: "xxs", color: tmp2(tmp3[4]).colors.ICON_SUBTLE, accessible: false };
      const UserIcon = tmp4(tmp3[12]).UserIcon;
      tmp16 = closure_5(UserIcon, obj);
    }
    tmp14 = tmp16;
  }
  if (tmp10) {
    let obj3 = { scaleAmountInPx: 4, style: tmp.pill, onPress: callback, accessibilityRole: "button", accessibilityLabel: formatToPlainStringResult, children: items1 };
    items1 = [tmp14, , ];
    const PressableScale = tmp4(tmp3[15]).PressableScale;
    let str = "text-default";
    const Text = tmp4(tmp3[14]).Text;
    if (null == target) {
      str = "text-subtle";
    }
    let obj4 = { variant: "body-xs/medium", color: str, lineClamp: 1, style: tmp.label, children: placeholder };
    items1[1] = closure_5(Text, obj4);
    const obj5 = { size: "xxs", color: onChange(guilds[4]).colors.ICON_SUBTLE, accessible: false };
    const ChevronSmallDownIcon = tmp4(tmp3[16]).ChevronSmallDownIcon;
    items1[2] = closure_5(ChevronSmallDownIcon, obj5);
    tmp19Result = tmp19(PressableScale, obj3);
  } else {
    const obj6 = { style: tmp.pill, accessible: true, accessibilityLabel: formatToPlainStringResult, children: items2 };
    items2 = [tmp14, ];
    const obj7 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.label, children: placeholder };
    items2[1] = closure_5(target(guilds[14]).Text, obj7);
    tmp19Result = tmp19(found, obj6);
  }
  return tmp19Result;
};
