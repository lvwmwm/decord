// Module ID: 19326
// Function ID: 19327
// Name: ConjureDatabaseTab
// Dependencies: [19, 21, 5830, 575, 5831, 1114, 4451, 19327, 7018, 6927, 5845, 2]
// Exports: default

// Module 19326 (ConjureDatabaseTab)
import nativeDefault from "native" /* 575 */;
import intl12 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import Stack_Stack from "Stack/Stack" /* 5830 */;
import Text_Text from "Text/Text" /* 5831 */;
import useConjureDatabaseLastBackupsDefault from "useConjureDatabaseLastBackups" /* 19327 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
function databaseSubLabel(children, relative) {
  let intl;
  let items;
  let obj4;
  let tmp = children;
  if (null != relative) {
    const obj = { spacing: nativeDefault.space.PX_4, children: items };
    const Stack = Stack_Stack.Stack;
    const obj2 = { variant: "body-sm/normal", color: "text-subtle", children };
    items = [_false(Text_Text.Text, obj2), ];
    const obj3 = { variant: "body-xs/normal", color: "text-muted", children: intl.formatToPlainString(_modDef4451.YQtn5L, obj4) };
    const Text = Text_Text.Text;
    intl = intl12.intl;
    obj4 = { time: relative.relative };
    items[1] = _false(Text, obj3);
    tmp = React3(Stack, obj);
  }
  return tmp;
}
({ jsx: c3, jsxs: closure_4 } = Fragment);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureDatabaseTab.tsx");

export default function ConjureDatabaseTab(projectId) {
  let hasConnectedApps;
  let hasPreview;
  let intl10;
  let intl11;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let isLive;
  let items;
  let items1;
  let items2;
  let items4;
  let obj11;
  let obj7;
  let onManageBackups;
  let onOpenConnectedApps;
  let tmp13;
  let tmp9;
  ({ hasPreview, isLive, hasConnectedApps, onManageBackups, onOpenConnectedApps } = projectId);
  const tmp3 = useConjureDatabaseLastBackupsDefault(projectId.projectId, hasPreview, isLive);
  const obj = { spacing: nativeDefault.space.PX_16, children: items };
  const Stack = Stack_Stack.Stack;
  const Text = Text_Text.Text;
  const intl = intl12.intl;
  const string = intl.string;
  const tmp7 = _modDef4451;
  items = [, , , ];
  const obj2 = { variant: "body-sm/normal", color: "text-subtle", children: string(hasPreview ? tmp7.rOjt5M : tmp7.wRcCY8) };
  items[0] = _false(Text, obj2);
  const TableRowGroup = tmp5(7018).TableRowGroup;
  const obj3 = { label: null, subLabel: null };
  const TableRow = tmp5(6927).TableRow;
  const intl2 = tmp5(1114).intl;
  const string2 = intl2.string;
  const tmpResult = _modDef4451;
  if (hasPreview) {
    obj3.label = string2(tmpResult.cjJdqL);
    const intl4 = tmp5(1114).intl;
    const stringResult = intl4.string(_modDef4451.NBIzSZ);
    const preview = tmp3.preview;
    let tmp4Result = stringResult;
    const tmp14 = databaseSubLabel;
    if (null != preview) {
      const obj4 = { spacing: nativeDefault.space.PX_4, children: items1 };
      const Stack4 = tmp5(5830).Stack;
      const obj5 = { variant: "body-sm/normal", color: "text-subtle", children: stringResult };
      items1 = [_false(Text_Text.Text, obj5), ];
      const obj6 = { variant: "body-xs/normal", color: "text-muted", children: intl11.formatToPlainString(_modDef4451.YQtn5L, obj7) };
      const Text4 = tmp5(5831).Text;
      intl11 = tmp5(1114).intl;
      obj7 = { time: preview.relative };
      items1[1] = _false(Text4, obj6);
      tmp4Result = tmp4(Stack4, obj4);
    }
    obj3.subLabel = tmp4Result;
    tmp9 = tmp14;
    tmp13 = obj3;
  } else {
    obj3.label = string2(tmpResult.h3WBgO);
    tmp9 = databaseSubLabel;
    const intl3 = tmp5(1114).intl;
    const stringResult1 = intl3.string(_modDef4451.sk1otB);
    const live = tmp3.live;
    let tmp4Result2 = stringResult1;
    if (null != live) {
      const obj8 = { spacing: nativeDefault.space.PX_4, children: items2 };
      const Stack3 = tmp5(5830).Stack;
      const obj9 = { variant: "body-sm/normal", color: "text-subtle", children: stringResult1 };
      items2 = [_false(Text_Text.Text, obj9), ];
      const obj10 = { variant: "body-xs/normal", color: "text-muted", children: intl10.formatToPlainString(_modDef4451.YQtn5L, obj11) };
      const Text3 = tmp5(5831).Text;
      intl10 = tmp5(1114).intl;
      obj11 = { time: live.relative };
      items2[1] = _false(Text3, obj10);
      tmp4Result2 = tmp4(Stack3, obj8);
    }
    obj3.subLabel = tmp4Result2;
    tmp13 = obj3;
  }
  const items3 = [_false(TableRow, tmp13), ];
  let tmp6Result = null;
  if (hasPreview) {
    tmp6Result = null;
    if (isLive) {
      const obj12 = { label: intl5.string(_modDef4451.yLsAhA), subLabel: tmp9(intl6.string(_modDef4451.zhnA45), tmp3.live) };
      const TableRow2 = tmp5(6927).TableRow;
      intl5 = tmp5(1114).intl;
      intl6 = tmp5(1114).intl;
      tmp6Result = tmp6(TableRow2, obj12);
    }
  }
  items3[1] = tmp6Result;
  items[1] = React3(TableRowGroup, { hasIcons: false, children: items3 });
  let tmp6Result4 = null;
  if (hasConnectedApps) {
    const obj13 = { variant: "body-sm/normal", color: "text-muted", children: intl7.string(_modDef4451.ktShzF) };
    const Text2 = tmp5(5831).Text;
    intl7 = tmp5(1114).intl;
    tmp6Result4 = tmp6(Text2, obj13);
  }
  items[2] = tmp6Result4;
  const obj14 = { spacing: nativeDefault.space.PX_8, children: items4 };
  const Stack2 = tmp5(5830).Stack;
  let tmp6Result5 = null;
  if (null != onManageBackups) {
    const obj15 = { size: "sm", variant: "secondary", text: intl8.string(_modDef4451.DwC4Rm), onPress: onManageBackups };
    const Button = tmp5(5845).Button;
    intl8 = tmp5(1114).intl;
    tmp6Result5 = tmp6(Button, obj15);
  }
  items4 = [tmp6Result5, ];
  let tmp6Result6 = null;
  if (hasConnectedApps) {
    tmp6Result6 = null;
    if (null != onOpenConnectedApps) {
      const obj16 = { size: "sm", variant: "secondary", text: intl9.string(_modDef4451.ApimDg), onPress: onOpenConnectedApps };
      const Button2 = tmp5(5845).Button;
      intl9 = tmp5(1114).intl;
      tmp6Result6 = tmp6(Button2, obj16);
    }
  }
  items4[1] = tmp6Result6;
  items[3] = React3(Stack2, obj14);
  return React3(Stack, obj);
};
