// Module ID: 15628
// Function ID: 15629
// Name: CheckpointTestingActionSheet
// Dependencies: [15629, 21, 5581, 1112, 3578, 6850, 7613, 15631, 7610, 7554, 6759, 2]
// Exports: default

// Module 15628 (CheckpointTestingActionSheet)
import intl4 from "intl" /* 1112 */;
import _modDef3578 from "module_3578" /* 3578 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import TableRowGroup2 from "TableRowGroup" /* 6850 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7554 */;
import ActionSheet2 from "ActionSheet" /* 7610 */;
import TableSwitchRow from "TableSwitchRow" /* 7613 */;
import CheckpointMitigationOverrideStore from "CheckpointMitigationOverrideStore" /* 15629 */;
import CheckpointTestingOptions from "CheckpointTestingOptions" /* 15631 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
function handleNoCharacterChange(isNoCharacter) {
  const obj = { isNoCharacter };
  closure_3.setState(obj);
}
function handleCompactAssetsChange(isCompactAssets) {
  const obj = { isCompactAssets };
  closure_3.setState(obj);
}
function CheckpointMitigationOverrides() {
  let items;
  const tmp = closure_3((isNoCharacter) => isNoCharacter.isNoCharacter);
  const tmp2 = closure_3((isCompactAssets) => isCompactAssets.isCompactAssets);
  const intl = intl4.intl;
  const stringResult = intl.string(_modDef3578.kXGgZf);
  const intl2 = intl4.intl;
  const stringResult1 = intl2.string(_modDef3578.FbmMyu);
  const intl3 = intl4.intl;
  const obj = { title: stringResult, hasIcons: false, children: items };
  const stringResult2 = intl3.string(_modDef3578.j5X4PU);
  const TableRowGroup = TableRowGroup2.TableRowGroup;
  items = [, ];
  const obj2 = { label: stringResult1, value: tmp, onValueChange: handleNoCharacterChange };
  items[0] = React3(TableSwitchRow.TableSwitchRow, obj2);
  const obj3 = { label: stringResult2, value: tmp2, onValueChange: handleCompactAssetsChange };
  items[1] = React3(TableSwitchRow.TableSwitchRow, obj3);
  return hasOwnProperty(TableRowGroup, obj);
}
let closure_3 = CheckpointMitigationOverrideStore.useCheckpointMitigationOverrideStore;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("modules/checkpoint/testing/native/CheckpointTestingActionSheet.tsx");

export default function CheckpointTestingActionSheet(mode) {
  let BottomSheetTitleHeader;
  let intl2;
  let items;
  let obj3;
  mode = mode.mode;
  let tmp = require;
  let tmp2 = dependencyMap;
  let obj = CheckpointTestingOptions;
  const checkpointTestingOptions = obj.getCheckpointTestingOptions(mode);
  let intl = intl4.intl;
  let stringResult = intl.string(_modDef3578.r0B3ck);
  const obj2 = { header: React3(BottomSheetTitleHeader, obj3), children: items };
  const ActionSheet = ActionSheet2.ActionSheet;
  obj3 = { title: intl2.string(_modDef3578["9dS734"]) };
  BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  intl2 = intl4.intl;
  let tmp5Result = "all" === mode;
  const tmp4 = hasOwnProperty;
  if (tmp5Result) {
    tmp5Result = tmp5(CheckpointMitigationOverrides, {});
  }
  items = [tmp5Result, ];
  const obj4 = {
    title: stringResult,
    hasIcons: false,
    children: checkpointTestingOptions.map((label) => {
      let intl;
      let stringResult;
      let obj = {
        label: intl.string(label.label),
        subLabel: stringResult,
        onPress() {
          const obj = ActionSheetActionCreatorsDefault;
          obj.hideActionSheet();
          label.action();
        }
      };
      const TableRow = label(closure_2[10]).TableRow;
      intl = label(closure_2[3]).intl;
      stringResult = undefined;
      const tmp = closure_4;
      const tmp2 = label;
      const tmp3 = closure_2;
      if (null != label.description) {
        const intl2 = tmp2(tmp3[3]).intl;
        stringResult = intl2.string(label.description);
      }
      return tmp(TableRow, obj, label.id);
    })
  };
  const TableRowGroup = TableRowGroup2.TableRowGroup;
  items[1] = React3(TableRowGroup, obj4);
  return tmp4(ActionSheet, obj2);
};
