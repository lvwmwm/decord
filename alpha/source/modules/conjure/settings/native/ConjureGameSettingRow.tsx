// Module ID: 19111
// Function ID: 19112
// Name: ConjureGameSettingRow
// Dependencies: [19, 17, 21, 5242, 575, 19112, 19113, 5762, 1113, 4381, 6947, 6856, 5671, 19114, 6855, 19099, 2]
// Exports: default

// Module 19111 (ConjureGameSettingRow)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import ConjureGamePickerSheetDefault from "ConjureGamePickerSheet" /* 19114 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { container: obj2 };
obj2 = { gap: nativeDefault.space.PX_8 };
let closure_6 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureGameSettingRow.tsx");

export default function ConjureGameSettingRow(def) {
  let dbuk9m;
  let disabled;
  let formatToPlainStringResult;
  let hint;
  let intl;
  let intl5;
  let items1;
  let pickingEmpty;
  let shortLinks;
  let tmp17;
  let value;
  def = def.def;
  ({ hint, shortLinks } = def);
  if (shortLinks === undefined) {
    shortLinks = false;
  }
  ({ value, pickingEmpty, disabled, onChange: importDefault, onPickingEmptyChange: dependencyMap } = def);
  let tmp = closure_6();
  let obj = def(19112);
  let closure_3 = obj.useConjureGameNameLookup();
  let items = value;
  if (!Array.isArray(value)) {
    items = [];
  }
  const isArray = Array.isArray(value) && 0 === value.length && !pickingEmpty;
  const tmp5 = def.key === def(19113).CONJURE_OVERLAY_GAMES_SETTING_KEY;
  const mapped = items.map((item) => {
    let tmp = closure_3(item);
    if (tmp == null) {
      tmp = item;
    }
    return tmp;
  });
  let joined = mapped.join(", ");
  let obj2 = { style: tmp.container, children: items1 };
  let tmp9 = null;
  const tmp8 = closure_3;
  if (tmp5) {
    const obj3 = { variant: "body-sm/normal", color: "text-default", children: intl.string(_modDef4381.cqWCNY) };
    const Text = tmp2(5762).Text;
    intl = tmp2(1113).intl;
    tmp9 = items(Text, obj3);
  }
  items1 = [tmp9, , , ];
  const TableRowGroup = tmp2(6947).TableRowGroup;
  const obj4 = {
    label: def.label,
    subLabel: joined,
    arrow: true,
    disabled,
    onPress() {
      let length;
      let obj2;
      let tmp = ActionSheetActionCreators;
      const showActionSheet = tmp.showActionSheet;
      const obj = { content: React3(ConjureGamePickerSheetDefault, obj2), key: "ConjureGamePickerSheet", stackingBehavior: "stack" };
      obj2 = {
        title: def.label,
        selected: items,
        onSubmit(arg0) {
          const tmp = 0 === arg0.length && 0 === length.length;
          if (!tmp) {
            closure_1_2(0 === arg0.length);
            closure_1_1(arg0);
          }
        }
      };
      showActionSheet(obj);
    }
  };
  const TableRow = tmp2(6856).TableRow;
  if ("" === joined) {
    const intl2 = tmp2(1113).intl;
    joined = intl2.string(_modDef4381["74Afoq"]);
  }
  const items2 = [items(TableRow, obj4), ];
  const TableCheckboxRow = tmp2(6855).TableCheckboxRow;
  const intl3 = tmp2(1113).intl;
  const string = intl3.string;
  const tmp15 = _modDef4381;
  if (tmp5) {
    dbuk9m = tmp15.dbuk9m;
    tmp17 = tmp14;
  } else {
    dbuk9m = tmp15["4I6yiG"];
    tmp17 = tmp14;
  }
  const obj5 = {
    label: string(dbuk9m),
    accessibilityLabel: formatToPlainStringResult,
    checked: isArray,
    disabled,
    onPress(arg0) {
      dependencyMap(!arg0);
      importDefault([]);
    }
  };
  formatToPlainStringResult = undefined;
  if (!tmp5) {
    const intl4 = tmp2(1113).intl;
    const obj6 = { label: def.label };
    formatToPlainStringResult = intl4.formatToPlainString(tmp17(4381).W1dflN, obj6);
  }
  const obj7 = { hasIcons: false, children: items2 };
  items2[1] = items(TableCheckboxRow, obj5);
  items1[1] = closure_5(TableRowGroup, obj7);
  let tmp12Result = null;
  if (!tmp5) {
    tmp12Result = null;
    if (null != hint) {
      const obj8 = { text: hint, variant: "body-xs/normal", color: "text-muted", shortLinks };
      tmp12Result = tmp12(tmp17(19099), obj8);
    }
  }
  items1[2] = tmp12Result;
  let tmp12Result2 = null;
  if (pickingEmpty) {
    const obj9 = { variant: "body-xs/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: intl5.string(tmp17(4381)["/++Pf+"]) };
    const Text2 = tmp2(5762).Text;
    intl5 = tmp2(1113).intl;
    tmp12Result2 = tmp12(Text2, obj9);
  }
  items1[3] = tmp12Result2;
  return closure_5(tmp8, obj2);
};
