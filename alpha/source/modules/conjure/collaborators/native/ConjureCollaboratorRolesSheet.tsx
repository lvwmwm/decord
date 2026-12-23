// Module ID: 11136
// Function ID: 11137
// Name: ConjureCollaboratorRolesSheet
// Dependencies: [32, 19, 17, 21, 5398, 575, 11137, 5553, 5834, 7876, 1114, 4499, 7817, 9379, 7586, 5925, 7113, 7021, 11138, 2]
// Exports: default

// Module 11136 (ConjureCollaboratorRolesSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let set;

let metroImportDefault;
let metroRequire;
let obj2;
function ConjureCollaboratorRolesSheet(guildId) {
  let ActionSheetHeaderPressableText;
  let BottomSheetTitleHeader;
  let Text;
  let closure_4;
  let formatToPlainString;
  let g5I05P;
  let intl;
  let intl2;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items2;
  let obj3;
  let obj4;
  let obj5;
  let obj8;
  let onSave;
  let str;
  let tmp12Result;
  let tmp8;
  ({ initialSelectedRoleIds: require, onSave } = guildId);
  let conjureGuildRoles;
  let first;
  react = undefined;
  guildId = guildId.guildId;
  let tmp3 = conjureGuildRoles;
  let tmp = closure_9();
  let obj = require("conjureGuildPickerSources");
  conjureGuildRoles = obj.useConjureGuildRoles(guildId);
  const tmp5 = first(react.useState(() => {
    set = new Set(require);
    return set;
  }), 2);
  first = tmp5[0];
  react = tmp5[1];
  let tmp7 = first(react.useState(""), 2);
  [str, tmp8] = tmp7;
  const trimmed = str.trim();
  let toLocaleLowerCaseResult = trimmed.toLocaleLowerCase();
  let c5 = toLocaleLowerCaseResult;
  let items = [toLocaleLowerCaseResult, conjureGuildRoles];
  const memo = react.useMemo(() => {
    let found;
    if ("" === c5) {
      found = conjureGuildRoles;
    } else {
      const tmp = conjureGuildRoles;
      found = conjureGuildRoles.filter((id) => {
        let hasItem = id.id === closure_1_5;
        if (!hasItem) {
          const name = id.name;
          const toLocaleLowerCaseResult = name.toLocaleLowerCase();
          hasItem = toLocaleLowerCaseResult.includes(tmp);
        }
        return hasItem;
      });
    }
    return found;
  }, items);
  let closure_6 = react.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    closure_4((size) => {
      if (closure_1) {
        if (size.size >= closure_2_0(conjureGuildRoles[7]).MAX_PROJECT_COLLABORATOR_ROLES) {
          return size;
        }
      }
      set = new Set(size);
      if (closure_1) {
        set.add(closure_0);
      } else {
        set.delete(closure_0);
      }
      return set;
    });
  }, []);
  const items1 = [onSave, first];
  const callback = react.useCallback(() => {
    const items = [...first];
    onSave(items);
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(ConjureCollaboratorRolesSheet_str);
  }, items1);
  let obj2 = { startExpanded: true, keyboardShouldPersistTaps: "handled", dismissAccessibilityLabel: intl.string(onSave(conjureGuildRoles[11]).un99lK), header: closure_6(BottomSheetTitleHeader, obj3), children: items2 };
  const ActionSheet = require("ActionSheet").ActionSheet;
  intl = require("intl").intl;
  obj3 = { title: intl2.string(onSave(conjureGuildRoles[11])["pO3+p5"]), subtitle: formatToPlainString(g5I05P, obj4), trailing: closure_6(ActionSheetHeaderPressableText, obj5) };
  BottomSheetTitleHeader = require("BottomSheetTitleHeader").BottomSheetTitleHeader;
  intl2 = require("intl").intl;
  const intl3 = require("intl").intl;
  formatToPlainString = intl3.formatToPlainString;
  obj4 = { count: first.size, max: require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES };
  g5I05P = onSave(conjureGuildRoles[11]).g5I05P;
  obj5 = { label: intl4.string(require("intl").t.i4jeWR), onPress: callback };
  ActionSheetHeaderPressableText = require("ActionSheetHeaderPressableText").ActionSheetHeaderPressableText;
  intl4 = require("intl").intl;
  const obj6 = { size: "md", round: true, grow: false, accessibilityLabel: intl5.string(require("intl").t.Sojqsr), placeholder: intl6.string(require("intl").t.Sojqsr), onChange: tmp8 };
  const SearchBar = require("SearchBar").SearchBar;
  intl5 = require("intl").intl;
  intl6 = require("intl").intl;
  items2 = [closure_6(SearchBar, obj6), ];
  const tmp11 = closure_7;
  if (0 === memo.length) {
    const obj7 = { style: tmp.roleListEmpty, children: closure_6(Text, obj8) };
    obj8 = { variant: "body-md/normal", color: "text-muted", children: intl7.string(require("intl").t.V6nAfF) };
    Text = tmp2(tmp3[15]).Text;
    intl7 = tmp2(tmp3[10]).intl;
    tmp12Result = tmp12(c5, obj7);
  } else {
    const obj9 = {
      hasIcons: false,
      children: memo.map((id) => {
          let formatToPlainStringResult;
          let obj2;
          const hasItem = first.has(id.id);
          let tmp3 = !hasItem;
          const tmp = first;
          if (tmp3) {
            tmp3 = tmp.size >= require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES;
          }
          const obj = {
            label: closure_6(onSave(conjureGuildRoles[18]), obj2),
            checked: hasItem,
            disabled: tmp3,
            accessibilityHint: formatToPlainStringResult,
            onPress(arg0) {
              return closure_6(id.id, arg0);
            }
          };
          const TableCheckboxRow = require("TableCheckboxRow").TableCheckboxRow;
          formatToPlainStringResult = undefined;
          obj2 = { role: id, children: id.name };
          const tmp6 = closure_6;
          const tmp7 = onSave;
          if (tmp3) {
            const intl = require("intl").intl;
            const formatToPlainString = intl.formatToPlainString;
            const obj3 = { max: require("ConjureProjectTypes").MAX_PROJECT_COLLABORATOR_ROLES };
            const prop = tmp7(conjureGuildRoles[11])["dH7+/Z"];
            formatToPlainStringResult = formatToPlainString(prop, obj3);
          }
          return tmp6(TableCheckboxRow, obj, id.id);
        })
    };
    const TableRowGroup = tmp2(tmp3[16]).TableRowGroup;
    tmp12Result = tmp12(TableRowGroup, obj9);
  }
  items2[1] = tmp12Result;
  return tmp11(ActionSheet, obj2);
}
let react = react_mod;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const ConjureCollaboratorRolesSheet_str = "ConjureCollaboratorRolesSheet";
let obj = { roleListEmpty: obj2 };
obj2 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureCollaboratorRolesSheet.tsx");

export default function showConjureCollaboratorRolesSheet(arg0) {
  let obj2;
  const obj = { content: metroRequire(ConjureCollaboratorRolesSheet, obj2), key: ConjureCollaboratorRolesSheet_str, stackingBehavior: "stack" };
  const showActionSheet = ActionSheetActionCreators.showActionSheet;
  obj2 = {};
  ActionSheetActionCreators;
  const merged = Object.assign(arg0);
  showActionSheet(obj);
};
