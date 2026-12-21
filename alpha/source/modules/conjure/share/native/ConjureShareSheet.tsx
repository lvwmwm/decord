// Module ID: 12740
// Function ID: 12741
// Name: ConjureShareSheet
// Dependencies: [19, 17, 21, 5299, 575, 5736, 10953, 1114, 4434, 7776, 11184, 7719, 12741, 5841, 2]
// Exports: default

// Module 12740 (ConjureShareSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ActionSheet2 from "ActionSheet" /* 7776 */;
import useConjureSharingModeDefault from "useConjureSharingMode" /* 10953 */;
import ConjureShareAccessDefault from "ConjureShareAccess" /* 12741 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
function hideShareSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(ConjureShareSheet_str);
}
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const ConjureShareSheet_str = "ConjureShareSheet";
let createStyles = createStyles_mod;
let obj = { header: obj2, body: obj3 };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_16 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureShareSheet.tsx");

export default function ConjureShareSheet(projectId) {
  let intl3;
  let items;
  let items1;
  let tmp8Result;
  projectId = projectId.projectId;
  const tmp = closure_7();
  const tmp4 = useConjureSharingModeDefault(projectId);
  const project = tmp4.project;
  const intl = intl4.intl;
  let tmp7Result = null;
  const obj = { style: tmp.header, children: items };
  const stringResult = intl.string(_modDef4434.mbybxl);
  const ActionSheet = ActionSheet2.ActionSheet;
  if (null != project) {
    const obj2 = { project, size: "dialog" };
    tmp7Result = tmp7(tmp2(11184), obj2);
  }
  items = [tmp7Result, ];
  const BottomSheetTitleHeader = tmp5(7719).BottomSheetTitleHeader;
  const intl2 = tmp5(1114).intl;
  const formatToPlainString = intl2.formatToPlainString;
  let str;
  const pgxjO4 = tmp2(4434).pgxjO4;
  if (project != null) {
    str = project.name;
  }
  if (str == null) {
    str = "";
  }
  const obj3 = { header: hasOwnProperty(View, obj), children: tmp8Result };
  const obj4 = { title: formatToPlainString(pgxjO4, { app: str }), subtitle: stringResult };
  items[1] = React3(BottomSheetTitleHeader, obj4);
  tmp8Result = null;
  if (null != project) {
    const obj5 = { style: tmp.body, children: items1 };
    const obj6 = { project, sharing: tmp4 };
    items1 = [React3(ConjureShareAccessDefault, obj6), ];
    const obj7 = { variant: "primary", text: intl3.string(intl4.t.i4jeWR), onPress: hideShareSheet };
    const Button = tmp5(5841).Button;
    intl3 = tmp5(1114).intl;
    items1[1] = React3(Button, obj7);
    tmp8Result = tmp8(tmp9, obj5);
  }
  return React3(ActionSheet, obj3);
};
export const CONJURE_SHARE_SHEET_KEY = "ConjureShareSheet";
