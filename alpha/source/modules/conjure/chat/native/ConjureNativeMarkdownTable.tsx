// Module ID: 11287
// Function ID: 11288
// Name: ConjureNativeMarkdownTable
// Dependencies: [32, 19, 17, 21, 5398, 575, 11286, 5925, 11172, 7876, 7817, 1114, 4499, 5834, 8273, 11288, 2]
// Exports: default

// Module 11287 (ConjureNativeMarkdownTable)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import Text_Text from "Text/Text" /* 5925 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7817 */;
import ActionSheet2 from "ActionSheet" /* 7876 */;
import conjureMarkdownTables from "conjureMarkdownTables" /* 11286 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let rect;
let tmp5;
const conjureMarkup = tmp5(11172);
function NativeTableGrid(table) {
  let headers;
  let items1;
  table = table.table;
  let flag = table.expanded;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = closure_10();
  const cell = tmp;
  let items = [table];
  let closure_3 = react.useMemo(() => {
    const obj = conjureMarkdownTables;
    const result = obj.estimateMarkdownTableColumnWidths(table);
    return result.map((flexBasis) => ({ flexBasis, flexGrow: flexBasis, flexShrink: 0 }));
  }, items);
  let obj = { style: tmp.table, children: items1 };
  let obj2 = {
    style: tmp.headerRow,
    children: headers.map((item, index) => {
      let Text;
      let alignCenter;
      let obj2;
      let str2;
      const items = [cell.cell, , ];
      let expandedCell;
      const tmp2 = metroRequire;
      if (flag) {
        expandedCell = tmp3.expandedCell;
      }
      items[1] = expandedCell;
      items[2] = closure_3[index];
      const obj = { style: items, children: metroImportDefault(Text, obj2) };
      Text = Text_Text.Text;
      if ("center" === table.alignments[index]) {
        alignCenter = tmp3.alignCenter;
      } else {
        alignCenter = "right" === tmp7 ? tmp3.alignRight : tmp3.alignLeft;
      }
      obj2 = { variant: "body-sm/semibold", color: "text-strong", accessibilityRole: "header", selectable: true, style: alignCenter, children: str2 };
      str2 = "";
      if ("" !== item) {
        const tmp5Result = conjureMarkup;
        str2 = tmp5Result.parseConjureMarkup(item, true, closure_9);
      }
      return metroImportDefault(tmp2, obj, index);
    })
  };
  headers = table.headers;
  items1 = [closure_7(closure_6, obj2), ];
  const rows = table.rows;
  items1[1] = rows.map((arr, index) => {
    let alignments;
    let items = [cell.bodyRow, ];
    let bodyRowLast;
    let tmp2 = metroRequire;
    const tmp = metroImportDefault;
    if (index === table.rows.length - 1) {
      bodyRowLast = cell.bodyRowLast;
    }
    let obj = {
      style: items,
      children: arr.map((item, index) => {
        let Text;
        let alignCenter;
        let obj2;
        let str2;
        const items = [cell.cell, , ];
        let expandedCell;
        const tmp2 = closure_2_6;
        if (flag) {
          expandedCell = tmp3.expandedCell;
        }
        items[1] = expandedCell;
        items[2] = closure_1_3[index];
        const obj = { style: items, children: closure_2_7(Text, obj2) };
        Text = table(cell[7]).Text;
        const tmp5 = table;
        const tmp6 = cell;
        if ("center" === alignments.alignments[index]) {
          alignCenter = tmp3.alignCenter;
        } else {
          alignCenter = "right" === tmp7 ? tmp3.alignRight : tmp3.alignLeft;
        }
        obj2 = { variant: "body-sm/normal", color: "text-default", selectable: true, style: alignCenter, children: str2 };
        str2 = "";
        if ("" !== item) {
          const tmp5Result = tmp5(tmp6[8]);
          str2 = tmp5Result.parseConjureMarkup(item, true, closure_2_9);
        }
        return closure_2_7(tmp2, obj, index);
      })
    };
    items[1] = bodyRowLast;
    return tmp(tmp2, obj, index);
  });
  return closure_8(closure_6, obj);
}
function ExpandedTableSheet(table) {
  let BottomSheetTitleHeader;
  let intl;
  let obj2;
  let obj3;
  let obj4;
  let obj5;
  table = table.table;
  const tmp = closure_10();
  const obj = { header: metroImportDefault(BottomSheetTitleHeader, obj2), children: metroImportDefault(metroRequire, obj3) };
  const ActionSheet = ActionSheet2.ActionSheet;
  obj2 = { title: intl.string(_modDef4499.l4EE7R) };
  BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  intl = intl2.intl;
  obj3 = { style: tmp.sheetContent, children: metroImportDefault(metroRequire, obj4) };
  obj4 = { style: tmp.container, children: metroImportDefault(hasOwnProperty, obj5) };
  obj5 = { horizontal: true, nestedScrollEnabled: true, showsHorizontalScrollIndicator: true, persistentScrollbar: true, contentContainerStyle: tmp.scrollContent, children: metroImportDefault(NativeTableGrid, { table, expanded: true }) };
  return metroImportDefault(ActionSheet, obj);
}
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = { allowList: false, allowHeading: false, allowLinks: true };
let createStyles = createStyles_mod;
let obj = { container: obj2, scrollContent: { minWidth: "100%" }, table: { minWidth: "100%" }, headerRow: obj3, bodyRow: obj4, bodyRowLast: { borderBottomWidth: 0 }, cell: obj5, expandedCell: { paddingVertical: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_12 }, expandAction: rect, sheetContent: { paddingBottom: nativeDefault.space.PX_16 }, alignLeft: { textAlign: "left" }, alignCenter: { textAlign: "center" }, alignRight: { textAlign: "right" } };
obj2 = { position: "relative", borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED };
obj4 = { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj5 = { paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_10, justifyContent: "flex-start" };
({ paddingVertical: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_12 });
rect = { position: "absolute", right: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_8 };
({ paddingBottom: nativeDefault.space.PX_16 });
let closure_10 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeMarkdownTable.tsx");

export default function ConjureNativeMarkdownTable(table) {
  let IconButton;
  let _undefined;
  let _undefined2;
  let c1;
  let c2;
  let intl;
  let items1;
  let obj4;
  let tmp3;
  let tmp5;
  table = table.table;
  importDefault = undefined;
  dependencyMap = undefined;
  const tmp = closure_10();
  [tmp3, c1] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  [tmp5, c2] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  const callback = react.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.width);
  }, []);
  const items = [table];
  const callback1 = react.useCallback((arg0) => {
    _undefined2(arg0);
  }, []);
  let obj = { style: tmp.container, children: items1 };
  let obj2 = { horizontal: true, nestedScrollEnabled: true, showsHorizontalScrollIndicator: true, persistentScrollbar: true, onLayout: callback, onContentSizeChange: callback1, contentContainerStyle: tmp.scrollContent, children: closure_7(NativeTableGrid, { table }) };
  const callback2 = react.useCallback(() => {
    let obj2;
    const obj = { key: "conjure-markdown-table-sheet", content: metroImportDefault(ExpandedTableSheet, obj2) };
    const showActionSheet = ActionSheetActionCreators.showActionSheet;
    obj2 = { table };
    ActionSheetActionCreators;
    showActionSheet(obj);
  }, items);
  items1 = [closure_7(closure_5, obj2), ];
  let tmp11Result = null;
  const tmp9 = closure_8;
  if (tmp3 > 0) {
    tmp11Result = null;
    if (tmp5 > tmp3 + 2) {
      const obj3 = { style: tmp.expandAction, children: closure_7(IconButton, obj4) };
      obj4 = { icon: closure_7(table(11288).MaximizeIcon, { size: "xs" }), size: "sm", variant: "secondary-overlay", onPress: callback2, accessibilityLabel: intl.string(_modDef4499.y0gNwM) };
      IconButton = table(8273).IconButton;
      intl = table(1114).intl;
      tmp11Result = tmp11(tmp10, obj3);
    }
  }
  items1[1] = tmp11Result;
  return tmp9(closure_6, obj);
};
