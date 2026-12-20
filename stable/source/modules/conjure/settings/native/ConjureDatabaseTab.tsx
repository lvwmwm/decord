// Module ID: 19208
// Function ID: 19209
// Name: ConjureDatabaseTab
// Dependencies: [19, 17, 21, 5244, 575, 6859, 5761, 5762, 1113, 4381, 5776, 2]
// Exports: default

// Module 19208 (ConjureDatabaseTab)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl14 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import Card_Card from "Card/Card" /* 6859 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
function DatabaseCard(arg0) {
  let description;
  let items;
  let items1;
  let status;
  let statusTone;
  let title;
  ({ title, status, statusTone, description } = arg0);
  const tmp = closure_7();
  const Card = Card_Card.Card;
  const obj = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack = Stack_Stack.Stack;
  const obj2 = { style: tmp.cardHeader, children: items };
  items = [React3(Text_Text.Heading, { variant: "heading-sm/semibold", color: "text-strong", children: title }), ];
  let str = "text-muted";
  const Text = Text_Text.Text;
  const tmp6 = View;
  if ("active" === statusTone) {
    str = "text-feedback-positive";
  }
  const obj3 = { children: hasOwnProperty(Stack, obj) };
  items[1] = React3(Text, { variant: "body-xs/semibold", color: str, children: status });
  items1 = [hasOwnProperty(tmp6, obj2), React3(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: description })];
  return React3(Card, obj3);
}
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: metroRequire } = Fragment);
let obj = { cardHeader: obj2 };
obj2 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureDatabaseTab.tsx");

export default function ConjureDatabaseTab(arg0) {
  let hasConnectedApps;
  let hasPreview;
  let intl11;
  let intl12;
  let intl13;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let isLive;
  let items;
  let items2;
  let onManageBackups;
  let onOpenConnectedApps;
  let str;
  let string2;
  let string3;
  let tmp4Result;
  let tmp4Result2;
  let tmp5Result3;
  ({ hasPreview, isLive, hasConnectedApps, onManageBackups, onOpenConnectedApps } = arg0);
  const obj = { spacing: nativeDefault.space.PX_16, children: items };
  const Stack = Stack_Stack.Stack;
  const Text = Text_Text.Text;
  const intl = intl14.intl;
  const string = intl.string;
  const tmp6 = _modDef4381;
  items = [, , , ];
  const obj2 = { variant: "body-sm/normal", color: "text-subtle", children: string(hasPreview ? tmp6.rOjt5M : tmp6.wRcCY8) };
  items[0] = React3(Text, obj2);
  const obj3 = { spacing: nativeDefault.space.PX_8, children: tmp5Result3 };
  const Stack2 = tmp2(5761).Stack;
  if (hasPreview) {
    const obj4 = { title: intl5.string(_modDef4381.cjJdqL), status: intl6.string(_modDef4381.djGfCK), statusTone: "active", description: intl7.string(_modDef4381.NBIzSZ) };
    intl5 = tmp2(1113).intl;
    intl6 = tmp2(1113).intl;
    intl7 = tmp2(1113).intl;
    const items1 = [React3(DatabaseCard, obj4), ];
    const obj5 = { title: intl8.string(_modDef4381.yLsAhA), status: string2(isLive ? tmp4Result.djGfCK : tmp4Result["9iTzqy"]), statusTone: str, description: string3(isLive ? tmp4Result2.zhnA45 : tmp4Result2.LXh3yd) };
    intl8 = tmp2(1113).intl;
    const intl9 = tmp2(1113).intl;
    string2 = intl9.string;
    tmp4Result = _modDef4381;
    str = "muted";
    const tmp10 = DatabaseCard;
    const tmp9 = metroRequire;
    if (isLive) {
      str = "active";
    }
    const intl10 = tmp2(1113).intl;
    string3 = intl10.string;
    tmp4Result2 = _modDef4381;
    const obj6 = { children: items1 };
    items1[1] = React3(tmp10, obj5);
    tmp5Result3 = tmp(tmp9, obj6);
  } else {
    const obj7 = { title: intl2.string(_modDef4381.h3WBgO), status: intl3.string(_modDef4381.djGfCK), statusTone: "active", description: intl4.string(_modDef4381.sk1otB) };
    intl2 = tmp2(1113).intl;
    intl3 = tmp2(1113).intl;
    intl4 = tmp2(1113).intl;
    tmp5Result3 = tmp5(DatabaseCard, obj7);
  }
  items[1] = React3(Stack2, obj3);
  let tmp5Result = null;
  if (hasConnectedApps) {
    const obj8 = { variant: "body-sm/normal", color: "text-muted", children: intl11.string(_modDef4381.ktShzF) };
    const Text2 = tmp2(5762).Text;
    intl11 = tmp2(1113).intl;
    tmp5Result = tmp5(Text2, obj8);
  }
  items[2] = tmp5Result;
  const obj9 = { spacing: nativeDefault.space.PX_8, children: items2 };
  const Stack3 = tmp2(5761).Stack;
  let tmp5Result4 = null;
  if (null != onManageBackups) {
    const obj10 = { size: "sm", variant: "secondary", text: intl12.string(_modDef4381.DwC4Rm), onPress: onManageBackups };
    const Button = tmp2(5776).Button;
    intl12 = tmp2(1113).intl;
    tmp5Result4 = tmp5(Button, obj10);
  }
  items2 = [tmp5Result4, ];
  let tmp5Result5 = null;
  if (hasConnectedApps) {
    tmp5Result5 = null;
    if (null != onOpenConnectedApps) {
      const obj11 = { size: "sm", variant: "secondary", text: intl13.string(_modDef4381.ApimDg), onPress: onOpenConnectedApps };
      const Button2 = tmp2(5776).Button;
      intl13 = tmp2(1113).intl;
      tmp5Result5 = tmp5(Button2, obj11);
    }
  }
  items2[1] = tmp5Result5;
  items[3] = hasOwnProperty(Stack3, obj9);
  return hasOwnProperty(Stack, obj);
};
