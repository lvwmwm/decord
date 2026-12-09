// Module ID: 17061
// Function ID: 17062
// Name: QuestHomeEmptyState
// Dependencies: [19, 17, 1071, 21, 5204, 575, 1113, 5716, 5382, 7585, 1381, 17062, 5752, 5725, 2]
// Exports: default

// Module 17061 (QuestHomeEmptyState)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import useChatLayoutDefault from "useChatLayout" /* 5382 */;
import useToken from "useToken" /* 5716 */;
import Text_Text from "Text/Text" /* 5725 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7585 */;
import QuestHomeEmptyStateImage from "QuestHomeEmptyStateImage" /* 17062 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let c3;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let tmp8;
const LinearGradientDefault = tmp8(5752);
({ View: c3, StyleSheet } = react_native);
const VerticalGradient = Constants.VerticalGradient;
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, emptyStateContainer: { justifyContent: "center", alignItems: "center", flex: 1 }, emptyStateContentContainer: obj2, emptyStateContentContainerScreenCentered: { top: -55 }, emptyStateContentTitle: { textAlign: "center" }, emptyStateContentDescription: { textAlign: "center", marginTop: 4 }, emptyImage: { flex: 1, width: "100%", aspectRatio: 1.6375545851528384, minWidth: "100%", position: "absolute", bottom: 0 }, backgroundImage: obj3, gradient: { height: 22, width: "100%", position: "absolute", bottom: 0 }, actionWrapper: { marginTop: 16, alignSelf: "center" } };
obj2 = { paddingHorizontal: nativeDefault.space.PX_32 };
createStyles = createStyles.createStyles;
obj3 = { width: "100%", height: undefined };
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyState.tsx");

export default function QuestHomeEmptyState(subtitle) {
  let action;
  let items;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj3;
  let obj4;
  let obj5;
  let obj8;
  let title;
  ({ action, title } = subtitle);
  if (title === undefined) {
    const intl = intl3.intl;
    title = intl.string(intl3.t.SdlRnK);
  }
  subtitle = subtitle.subtitle;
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
  obj4 = { style: tmp5.container, children: metroImportDefault(_false, obj5) };
  let tmp12Result = null;
  obj5 = { style: tmp5.emptyStateContainer, children: items2 };
  if (!isChatLockedOpen) {
    const obj6 = { children: items };
    const obj7 = { style: tmp5.emptyImage, children: hasOwnProperty(QuestHomeEmptyStateImage.QuestHomeEmptyStateImage, obj8) };
    obj8 = { style: tmp5.backgroundImage, resizeMode: "cover" };
    items = [hasOwnProperty(_false, obj7), ];
    const obj10 = { style: tmp5.gradient, end: null, start: null, colors: items1 };
    ({ END: obj9.end, START: obj9.start } = VerticalGradient);
    items1 = ["rgba(0, 0, 0, 0)", token];
    items[1] = hasOwnProperty(LinearGradientDefault, obj10);
    tmp12Result = tmp12(metroRequire, obj6);
  }
  items2 = [tmp12Result, ];
  const obj11 = { style: items3, children: items4 };
  items3 = [, ];
  ({ emptyStateContentContainer: arr4[0], emptyStateContentContainerScreenCentered: arr4[1] } = tmp5);
  items4 = [, , ];
  const obj12 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: tmp5.emptyStateContentTitle, children: title };
  items4[0] = hasOwnProperty(Text_Text.Text, obj12);
  const obj13 = { variant: "body-md/normal", color: "text-default", style: tmp5.emptyStateContentDescription, children: subtitle };
  items4[1] = hasOwnProperty(Text_Text.Text, obj13);
  let tmp10Result = null != action;
  if (tmp10Result) {
    const obj24 = { style: tmp5.actionWrapper, children: action };
    tmp10Result = tmp10(tmp11, obj24);
  }
  items4[2] = tmp10Result;
  items2[1] = metroImportDefault(_false, obj11);
  return hasOwnProperty(SafeAreaPaddingView, obj2);
};
