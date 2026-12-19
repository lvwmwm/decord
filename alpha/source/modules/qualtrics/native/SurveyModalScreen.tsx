// Module ID: 19073
// Function ID: 19074
// Name: SurveyModalScreen
// Dependencies: [19, 17, 7721, 21, 5299, 575, 6952, 18166, 7420, 5820, 7703, 5827, 1114, 5841, 2209, 5826, 2]
// Exports: SurveyModalHeader, default

// Module 19073 (SurveyModalScreen)
import nativeDefault from "native" /* 575 */;
import react_native from "react-native" /* 5820 */;
import NavigatorHeader2 from "NavigatorHeader" /* 6952 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7420 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7721 */;
import ClipboardCheckIcon2 from "ClipboardCheckIcon" /* 18166 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let importDefault;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let tmp;
const _modDef2209 = tmp(2209);
({ Keyboard: closure_4, ScrollView: hasOwnProperty, View: metroRequire } = react_native2);
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: metroImportAll, Fragment: c9, jsxs: c10 } = Fragment);
let closure_11 = createStyles.createStyles(() => {
  let items;
  let obj9;
  let size1;
  let num = arg0;
  if (arg0 === undefined) {
    num = 0;
  }
  const obj = { screen: { flex: 1, paddingBottom: num }, scroll: { flex: 1 }, scrollContent: { flexGrow: 1, padding: nativeDefault.space.PX_16 }, content: { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center", gap: nativeDefault.space.PX_16 }, progress: { gap: nativeDefault.space.PX_8 }, track: { height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, overflow: "hidden" }, first: size, second: size1, footer: { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_MUTED }, actions: { width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center" }, thanks: { flex: 1, justifyContent: "center", gap: 0 }, successIcon: { alignSelf: "flex-start", padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE, marginBottom: nativeDefault.space.PX_16 }, thanksBody: { marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 }, headerIcon: obj9 };
  ({ flexGrow: 1, padding: nativeDefault.space.PX_16 });
  ({ width: "100%", maxWidth: ACTION_SHEET_MAX_WIDTH, alignSelf: "center", gap: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, overflow: "hidden" });
  size = { height: "100%", width: "50%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  size1 = { height: "100%", width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_16, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_MUTED });
  ({ alignSelf: "flex-start", padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE, marginBottom: nativeDefault.space.PX_16 });
  ({ marginTop: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_24 });
  obj9 = { marginEnd: nativeDefault.space.PX_8, transform: items };
  items = [{ translateY: -nativeDefault.space.PX_4 / 2 }];
  ({ translateY: -nativeDefault.space.PX_4 / 2 });
  return obj;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/qualtrics/native/SurveyModalScreen.tsx");

export default function SurveyModalScreen(arg0) {
  let Stack;
  let children;
  let closure_1;
  let footer;
  let intl;
  let intl2;
  let intl3;
  let items5;
  let obj11;
  let obj13;
  let obj15;
  let obj3;
  let onClose;
  let question;
  let thanksBody;
  let tmp11;
  let tmp13;
  let tmp14;
  ({ question, footer } = arg0);
  importDefault = undefined;
  let tmp = importDefault;
  ({ thanksBody, onClose, children } = arg0);
  const tmp3 = closure_11(useSafeAreaInsetsKeyboardAwareDefault().insets.bottom);
  const ref = react.useRef(null);
  importDefault = tmp5;
  const items = [tmp5];
  const effect = react.useEffect(() => {
    const tmp = closure_1;
    if (tmp) {
      React3.dismiss();
      const obj2 = { ref };
      const obj = react_native;
      const result = obj.setAccessibilityFocus(obj2);
    }
  }, items);
  let obj = { style: tmp3.screen, children: items5 };
  let obj2 = { style: tmp3.scroll, contentContainerStyle: tmp3.scrollContent, keyboardShouldPersistTaps: "handled", children: closure_8(closure_6, obj3) };
  const items1 = [tmp3.content, ];
  let thanks = tmp5;
  const tmp10 = closure_5;
  if (null == question) {
    thanks = tmp3.thanks;
  }
  items1[1] = thanks;
  const obj4 = { children: null };
  const obj5 = { style: null, children: null };
  obj3 = { style: items1, children: closure_10(tmp11, tmp14) };
  tmp11 = closure_9;
  if (null == question) {
    obj5.style = tmp3.successIcon;
    const obj6 = { size: "md", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
    const CheckmarkSmallIcon = ref(7703).CheckmarkSmallIcon;
    obj5.children = closure_8(CheckmarkSmallIcon, obj6);
    const items2 = [closure_8(closure_6, obj5), , , ];
    const obj7 = { ref, variant: "heading-lg/semibold", children: intl2.string(ref(1114).t.kZbFIO) };
    const Heading = ref(5827).Heading;
    intl2 = ref(1114).intl;
    items2[1] = closure_8(Heading, obj7);
    const obj8 = { variant: "body-md/normal", color: "text-subtle", style: tmp3.thanksBody, children: thanksBody };
    items2[2] = closure_8(ref(5827).Text, obj8);
    const obj9 = { text: intl3.string(ref(1114).t.cpT0Cq), variant: "secondary", onPress: onClose };
    const Button = ref(5841).Button;
    intl3 = ref(1114).intl;
    items2[3] = closure_8(Button, obj9);
    obj4.children = items2;
    tmp13 = ref;
    tmp14 = obj4;
  } else {
    obj5.style = tmp3.progress;
    const obj10 = { variant: "body-sm/medium", color: "text-subtle", children: intl.format(_modDef2209.oVt9CC, obj11) };
    const Text = ref(5827).Text;
    intl = ref(1114).intl;
    obj11 = { step: question };
    const items3 = [closure_8(Text, obj10), ];
    const obj12 = { style: tmp3.track, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_8(closure_6, obj13) };
    obj13 = { style: 1 === question ? tmp3.first : tmp3.second };
    items3[1] = closure_8(closure_6, obj12);
    obj5.children = items3;
    const items4 = [closure_10(closure_6, obj5), children];
    obj4.children = items4;
    tmp13 = ref;
    tmp14 = obj4;
  }
  items5 = [closure_8(tmp10, obj2), ];
  let tmp9Result = null;
  if (null != question) {
    tmp9Result = null;
    if (null != footer) {
      const obj14 = { style: tmp3.footer, children: closure_8(Stack, obj15) };
      obj15 = { direction: "horizontal", spacing: nativeDefault.space.PX_8, style: tmp3.actions, children: footer };
      Stack = tmp13(5826).Stack;
      tmp9Result = tmp9(tmp8, obj14);
    }
  }
  items5[1] = tmp9Result;
  return closure_10(closure_6, obj);
};
export function SurveyModalHeader(title) {
  let ClipboardCheckIcon;
  let obj2;
  let obj3;
  title = title.title;
  const obj = { title, icon: metroImportAll(metroRequire, obj2) };
  obj2 = { style: closure_11().headerIcon, children: metroImportAll(ClipboardCheckIcon, obj3) };
  const NavigatorHeader = NavigatorHeader2.NavigatorHeader;
  obj3 = { size: "sm", color: nativeDefault.colors.ICON_DEFAULT };
  ClipboardCheckIcon = ClipboardCheckIcon2.ClipboardCheckIcon;
  return metroImportAll(NavigatorHeader, obj);
}
