// Module ID: 11547
// Function ID: 11548
// Name: ConjureServerPickerSheet
// Dependencies: [32, 19, 17, 21, 5398, 575, 5926, 1114, 7112, 5835, 7115, 6874, 7877, 7818, 7587, 4499, 7162, 2]
// Exports: default

// Module 11547 (ConjureServerPickerSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Text_Text from "Text/Text" /* 5926 */;
import GuildIcon from "GuildIcon" /* 6874 */;
import TableRadioGroup2 from "TableRadioGroup" /* 7112 */;
import TableRadioRow2 from "TableRadioRow" /* 7115 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let name;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { scroll: { flex: 1, minHeight: 0 }, list: obj2, empty: obj3 };
obj2 = { paddingBottom: nativeDefault.space.PX_64 };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 };
let closure_9 = createStyles(obj);
const other = "other";
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureServerPickerSheet.tsx");

export default function ConjureServerPickerSheet(selectedGuildId) {
  let Text;
  let guilds;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items3;
  let items4;
  let obj3;
  let obj6;
  let otherOption;
  let title;
  let tmp19;
  let tmp7;
  ({ sheetKey: require, title, guilds } = selectedGuildId);
  selectedGuildId = selectedGuildId.selectedGuildId;
  if (selectedGuildId === undefined) {
    selectedGuildId = null;
  }
  ({ onPick: dependencyMap, otherOption } = selectedGuildId);
  let str2;
  const tmp2 = closure_9();
  let obj = str2;
  const tmp4 = otherOption(str2.useState(""), 2);
  str2 = "";
  const str = tmp4[0];
  const tmp5 = tmp4[1];
  if (guilds.length >= 6) {
    const trimmed = str.trim();
    str2 = trimmed.toLocaleLowerCase();
  }
  const items = [guilds, str2];
  const memo = obj.useMemo(() => {
    let found;
    if ("" === str2) {
      found = guilds;
    } else {
      found = guilds.filter((name) => {
        name = name.name;
        const toLocaleLowerCaseResult = name.toLocaleLowerCase();
        return toLocaleLowerCaseResult.includes(str2);
      });
    }
    return found;
  }, items);
  let tmp6 = null;
  if (null != otherOption) {
    const label = otherOption.label;
    let toLocaleLowerCaseResult = label.toLocaleLowerCase();
    tmp6 = null;
    if (toLocaleLowerCaseResult.includes(str2)) {
      tmp6 = otherOption;
    }
  }
  if (0 === memo.length) {
    let tmp7Result;
    let tmp13;
    if (null == tmp6) {
      let obj2 = { style: tmp2.empty, children: closure_6(Text, obj3) };
      obj3 = { variant: "body-md/normal", color: "text-muted", children: intl.string(intl4.t.V6nAfF) };
      Text = Text_Text.Text;
      intl = intl4.intl;
      tmp7Result = closure_6(View, obj2);
      tmp13 = require;
      tmp7 = closure_6;
    }
    const obj4 = { scrollable: guilds.length >= 6, keyboardShouldPersistTaps: "handled", header: tmp7(tmp13(7818).BottomSheetTitleHeader, obj6), children: tmp19 };
    const ActionSheet = tmp13(7877).ActionSheet;
    tmp19 = tmp7Result;
    obj6 = { title };
    if (guilds.length >= 6) {
      const obj7 = { children: items1 };
      const obj8 = { size: "md", round: true, grow: false, accessibilityLabel: intl2.string(guilds(4499)["+g5NWE"]), placeholder: intl3.string(guilds(4499)["+g5NWE"]), onChange: tmp5 };
      const SearchBar = tmp13(7587).SearchBar;
      intl2 = tmp13(1114).intl;
      intl3 = tmp13(1114).intl;
      items1 = [tmp7(SearchBar, obj8), ];
      const obj9 = { style: null, contentContainerStyle: null, keyboardShouldPersistTaps: "handled", children: tmp7Result };
      ({ scroll: obj12.style, list: obj12.contentContainerStyle } = tmp2);
      items1[1] = tmp7(tmp13(7162).BottomSheetScrollView, obj9);
      tmp19 = closure_8(closure_7, obj7);
    }
    return tmp7(ActionSheet, obj4);
  }
  tmp7 = closure_6;
  let selected;
  const TableRadioGroup = TableRadioGroup2.TableRadioGroup;
  if (otherOption != null) {
    selected = otherOption.selected;
  }
  if (true === selected) {
    selectedGuildId = other;
  }
  const obj10 = {
    hasIcons: true,
    value: selectedGuildId,
    onChange: function handlePick(arg0) {
      require = arg0;
      if (arg0 === other) {
        const obj2 = ActionSheetActionCreatorsDefault;
        obj2.hideActionSheet(require);
        const obj3 = otherOption;
        if (otherOption != null) {
          obj3.onPick();
        }
      } else {
        const found = guilds.find((id) => id.id === closure_0);
        if (null != found) {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet(require);
          dependencyMap(found);
        }
      }
    },
    accessibilityLabel: title,
    children: items4
  };
  if (null != tmp6) {
    const obj11 = { value: other, label: null, labelLineClamp: 1, icon: null };
    ({ label: obj5.label, icon: obj5.icon } = tmp6);
    const items2 = [tmp7(tmp8(7115).TableRadioRow, obj11, other)];
    items3 = items2;
  } else {
    items3 = [];
  }
  items4 = [
    ...items3,
    ...memo.map((guild) => {
      let obj2;
      let tmp;
      const obj = { value: guild.id, label: guild.name, labelLineClamp: 1, icon: closure_1_6(tmp, obj2) };
      const TableRadioRow = TableRadioRow2.TableRadioRow;
      obj2 = { guild, size: GuildIcon.GuildIconSizes.SMALL_32 };
      tmp = guilds(dependencyMap[11]);
      return closure_1_6(TableRadioRow, obj, guild.id);
    })
  ];
  tmp7Result = tmp7(TableRadioGroup, obj10);
  tmp13 = tmp8;
};
