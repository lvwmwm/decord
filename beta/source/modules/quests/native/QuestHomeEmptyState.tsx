// Module ID: 17008
// Function ID: 17009
// Name: QuestHomeEmptyState
// Dependencies: [19, 17, 1071, 21, 5186, 575, 1113, 5699, 5365, 7568, 1381, 17009, 5735, 5708, 2]
// Exports: default

// Module 17008 (QuestHomeEmptyState)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import useChatLayoutDefault from "useChatLayout" /* 5365 */;
import useToken from "useToken" /* 5699 */;
import Text_Text from "Text/Text" /* 5708 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7568 */;
import QuestHomeEmptyStateImage from "QuestHomeEmptyStateImage" /* 17009 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let c3;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let tmp8;
const LinearGradientDefault = tmp8(5735);
({ View: c3, StyleSheet } = react_native);
const VerticalGradient = Constants.VerticalGradient;
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, emptyStateContainer: { justifyContent: "center", alignItems: "center", flex: 1 }, emptyStateContainerBelowContent: obj2, emptyStateContentContainer: obj3, emptyStateContentContainerScreenCentered: { top: -55 }, emptyStateContentTitle: { textAlign: "center" }, emptyStateContentDescription: { textAlign: "center", marginTop: 4 }, emptyImage: { flex: 1, width: "100%", aspectRatio: 1.6375545851528384, minWidth: "100%", position: "absolute", bottom: 0 }, backgroundImage: obj4, gradient: { height: 22, width: "100%", position: "absolute", bottom: 0 }, actionWrapper: { marginTop: 16, alignSelf: "center" } };
obj2 = { justifyContent: "flex-start", paddingTop: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_32 };
obj4 = { width: "100%", height: undefined };
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyState.tsx");

export default function QuestHomeEmptyState(hasContentAbove) {
  let action;
  let items1;
  let items2;
  let items3;
  let items5;
  let obj3;
  let obj4;
  let obj5;
  let obj8;
  let title;
  let flag = hasContentAbove.hasContentAbove;
  if (flag === undefined) {
    flag = false;
  }
  ({ action, title } = hasContentAbove);
  if (title === undefined) {
    const intl = intl3.intl;
    title = intl.string(intl3.t.SdlRnK);
  }
  let subtitle = hasContentAbove.subtitle;
  if (subtitle === undefined) {
    const intl2 = intl3.intl;
    subtitle = intl2.string(intl3.t["R7mv+G"]);
  }
  const tmp5 = closure_8();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWER);
  const isChatLockedOpen = useChatLayoutDefault().isChatLockedOpen;
  const obj2 = { bottom: obj3.isAndroid(), style: tmp5.container, children: hasOwnProperty(_false, obj4) };
  const SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  obj3 = PlatformUtils;
  const items = [tmp5.emptyStateContainer, ];
  obj4 = { style: tmp5.container, children: metroImportDefault(_false, obj5) };
  obj5 = { style: items, children: items3 };
  const tmp13 = flag && tmp5.emptyStateContainerBelowContent;
  items[1] = tmp13;
  let tmp12Result = null;
  if (!isChatLockedOpen) {
    const obj6 = { children: items1 };
    const obj7 = { style: tmp5.emptyImage, children: hasOwnProperty(QuestHomeEmptyStateImage.QuestHomeEmptyStateImage, obj8) };
    obj8 = { style: tmp5.backgroundImage, resizeMode: "cover" };
    items1 = [hasOwnProperty(_false, obj7), ];
    const obj10 = { style: tmp5.gradient, end: null, start: null, colors: items2 };
    ({ END: obj9.end, START: obj9.start } = VerticalGradient);
    items2 = ["rgba(0, 0, 0, 0)", token];
    items1[1] = hasOwnProperty(LinearGradientDefault, obj10);
    tmp12Result = tmp12(metroRequire, obj6);
  }
  items3 = [tmp12Result, ];
  const items4 = [tmp5.emptyStateContentContainer, ];
  const obj11 = { style: items4, children: items5 };
  const tmp17 = !flag && tmp5.emptyStateContentContainerScreenCentered;
  items4[1] = tmp17;
  items5 = [, , ];
  const obj12 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: tmp5.emptyStateContentTitle, children: title };
  items5[0] = hasOwnProperty(Text_Text.Text, obj12);
  const obj13 = { variant: "body-md/normal", color: "text-default", style: tmp5.emptyStateContentDescription, children: subtitle };
  items5[1] = hasOwnProperty(Text_Text.Text, obj13);
  let tmp10Result = null != action;
  if (tmp10Result) {
    const obj24 = { style: tmp5.actionWrapper, children: action };
    tmp10Result = tmp10(tmp11, obj24);
  }
  items5[2] = tmp10Result;
  items3[1] = metroImportDefault(_false, obj11);
  return hasOwnProperty(SafeAreaPaddingView, obj2);
};
