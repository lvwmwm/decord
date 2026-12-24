// Module ID: 12842
// Function ID: 12843
// Name: ConjureRecipientFrame
// Dependencies: [19, 17, 5399, 5580, 21, 575, 5398, 1662, 5951, 1503, 12843, 12844, 504, 12831, 12845, 6138, 5925, 1114, 4499, 8275, 12847, 5939, 12849, 12853, 6867, 5924, 12250, 12855, 12857, 2]
// Exports: ConjureShareIncludes, default

// Module 12842 (ConjureRecipientFrame)
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import _modDef1662 from "module_1662" /* 1662 */;
import _modDef4499 from "module_4499" /* 4499 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import Stack_Stack from "Stack/Stack" /* 5924 */;
import Text_Text from "Text/Text" /* 5925 */;
import timing_timing from "timing/timing" /* 5951 */;
import ConjureAppSheetIconDefault from "ConjureAppSheetIcon" /* 12250 */;
import useConjureSharedProjectFrameDefault from "useConjureSharedProjectFrame" /* 12831 */;
import useConjureRecipientFrameDefault from "useConjureRecipientFrame" /* 12843 */;
import useConjureDemoProgressDefault from "useConjureDemoProgress" /* 12844 */;
import useInlineFrameOAuthNavigationDefault from "useInlineFrameOAuthNavigation" /* 12845 */;
import FrameRenderTargetDefault from "FrameRenderTarget" /* 12849 */;
import conjureShareIncludesDefault from "conjureShareIncludes" /* 12855 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 12857 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, label, set;

let StyleSheet;
let c9;
let closure_4;
let metroImportAll;
let metroImportDefault;
let obj10;
let obj11;
let obj12;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
function RevealVeil() {
  let items3;
  let sharedValue;
  let tmp5;
  let tmp6;
  const tmp = closure_11();
  let obj = sharedValue(1662);
  sharedValue = obj.useSharedValue(1);
  const items = [sharedValue];
  const effect = react.useEffect(() => {
    set = sharedValue.set;
    let obj = timing_timing;
    const result = set(obj.withTiming(0, { duration: 240 }));
    return () => {
      const obj = sharedValue(dependencyMap[7]);
      return obj.cancelAnimation(closure_1_0);
    };
  }, items);
  const items1 = [closure_12, sharedValue];
  let c0;
  [tmp5, tmp6] = items1;
  const obj2 = sharedValue(1662);
  class ConjureRecipientFrameTsx1 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items2 = [tmp6];
  ConjureRecipientFrameTsx1.__closure = items2;
  ConjureRecipientFrameTsx1.__workletHash = 573807664424;
  ConjureRecipientFrameTsx1.__initData = tmp5;
  const animatedStyle = obj2.useAnimatedStyle(ConjureRecipientFrameTsx1);
  const obj3 = { pointerEvents: "none", style: items3, accessible: false };
  items3 = [tmp.revealVeil, animatedStyle];
  return closure_7(_modDef1662.View, obj3);
}
({ View: closure_4, StyleSheet } = react_native);
const FrameLayoutModes = FramesConstants.FrameLayoutModes;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
const PX_6 = nativeDefault.space.PX_6;
const PX_48 = nativeDefault.space.PX_48;
let createStyles = createStyles_mod;
let obj = { noticeBar: obj2, previewNoticeBar: obj3, liveNoticeBar: obj4, noticeMeta: obj5, noticeText: { flexShrink: 1 }, stage: obj6, spinner: { alignSelf: "center" }, revealVeil: obj7, notice: obj8, loadingCard: obj9, progressTrack: size, progressFill: obj10, hint: { textAlign: "center" }, rows: obj11, row: obj12, name: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginHorizontal: -nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_6, borderBottomWidth: 1 };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_POSITIVE };
obj5 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minWidth: 0 };
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, marginHorizontal: -nativeDefault.space.PX_16, justifyContent: "center", overflow: "hidden" };
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj8 = { padding: nativeDefault.space.PX_16, width: "100%", alignSelf: "center" };
obj9 = { padding: nativeDefault.space.PX_24, width: "100%", maxWidth: 300, alignSelf: "center" };
size = { width: "100%", height: PX_6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, overflow: "hidden" };
obj10 = { height: "100%", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj11 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
obj12 = { padding: nativeDefault.space.PX_12 };
let closure_11 = createStyles(obj);
let closure_12 = { code: "(function ConjureRecipientFrameTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/share/native/ConjureRecipientFrame.tsx");

export default function ConjureRecipientFrame(onClose) {
  let attempt;
  let channelId;
  let closure_1;
  let demo;
  let frameId;
  let guildId;
  let intl4;
  let intl6;
  let intl7;
  let items2;
  let items5;
  let items8;
  let obj13;
  let obj20;
  let range;
  let reset;
  let retry;
  let shared;
  let state;
  let string;
  let string2;
  let tmp17Result;
  let tmp17Result4;
  let tmp2Result;
  let tmp2Result5;
  let useReducedMotion;
  onClose = onClose.onClose;
  const merged = Object.assign(onClose, Object.assign({ onClose: 0 }));
  const height = useWindowDimensionsDefault().height;
  const tmp4 = closure_11();
  ({ shared, guildId, channelId } = merged);
  ({ demo, frameId, attempt, state, retry, reset } = useConjureRecipientFrameDefault(merged));
  useConjureRecipientFrameDefault(merged);
  const tmp7 = useConjureDemoProgressDefault("pending" === state, attempt);
  const items = [AccessibilityStore];
  const obj2 = { guildId, channelId };
  const obj = onClose(504);
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const tmp10 = useConjureSharedProjectFrameDefault(shared.project, shared.application, obj2);
  importDefault = tmp10;
  const obj3 = onClose(12831);
  const sharedFrameDestinationLabel = obj3.useSharedFrameDestinationLabel(shared.project, shared.application, obj2);
  let id = null;
  const tmp12 = useInlineFrameOAuthNavigationDefault;
  if (!demo) {
    id = null;
    if ("ready" === state) {
      id = shared.application.id;
    }
  }
  tmp12(id);
  const items1 = [tmp4.noticeBar, ];
  const obj4 = { style: items1, children: null };
  items1[1] = demo ? tmp4.previewNoticeBar : tmp4.liveNoticeBar;
  const obj5 = { style: tmp4.noticeMeta, children: items2 };
  const CircleInformationIcon = tmp8(6138).CircleInformationIcon;
  const colors = tmp2(575).colors;
  items2 = [, , ];
  const obj6 = { size: "xs", color: demo ? colors.ICON_FEEDBACK_INFO : colors.ICON_FEEDBACK_POSITIVE };
  items2[0] = closure_7(CircleInformationIcon, obj6);
  let str2 = "text-feedback-positive";
  const Text = tmp8(5925).Text;
  if (demo) {
    str2 = "text-feedback-info";
  }
  const obj7 = { variant: "body-xs/semibold", color: str2, children: string(demo ? tmp2Result["SPpJ9/"] : tmp2Result.JIiqbR) };
  const intl = tmp8(1114).intl;
  string = intl.string;
  tmp2Result = _modDef4499;
  items2[1] = closure_7(Text, obj7);
  const obj8 = { variant: "body-xs/normal", color: "text-default", style: tmp4.noticeText, lineClamp: 1, children: string2(demo ? tmp2Result5.LNvYZ9 : tmp2Result5.JY8K8F) };
  const Text2 = tmp8(5925).Text;
  const intl2 = tmp8(1114).intl;
  string2 = intl2.string;
  tmp2Result5 = _modDef4499;
  items2[2] = closure_7(Text2, obj8);
  const items3 = [closure_8(closure_4, obj5), ];
  if (demo) {
    if ("ready" === state) {
      const obj9 = { variant: "tertiary", size: "sm", icon: closure_7(onClose(12847).RefreshIcon, { size: "xs" }), accessibilityLabel: intl4.string(_modDef4499["jq/Gas"]), onPress: reset };
      const IconButton = tmp8(8275).IconButton;
      intl4 = tmp8(1114).intl;
      tmp17Result = tmp17(IconButton, obj9);
    }
    items3[1] = tmp17Result;
    obj4.children = items3;
    const items4 = [closure_8(closure_4, obj4), ];
    const obj10 = { style: items5, children: tmp17Result4 };
    items5 = [tmp4.stage, ];
    const obj11 = { height: 0.46 * height };
    items5[1] = obj11;
    if ("ready" === state) {
      const obj12 = { frameId, level: onClose(12853).FrameStackLevel.AboveAppContent, presentation: obj13 };
      obj13 = { layoutMode: FrameLayoutModes.FOCUSED };
      const tmp2Result6 = FrameRenderTargetDefault;
      const items6 = [closure_7(tmp2Result6, obj12), ];
      let tmp17Result3 = null;
      const tmp29 = closure_9;
      if (!stateFromStores) {
        const _HermesInternal2 = HermesInternal;
        tmp17Result3 = tmp17(RevealVeil, {}, "" + frameId + ":" + attempt);
      }
      const obj14 = { children: items6 };
      items6[1] = tmp17Result3;
      tmp17Result4 = tmp15(tmp29, obj14);
    } else if ("loading" === state) {
      const obj15 = { style: tmp4.spinner, children: closure_7(onClose(6867).ActivityIndicator, {}) };
      tmp17Result4 = tmp17(tmp16, obj15);
    } else {
      let tmp23;
      const obj16 = { spacing: nativeDefault.space.PX_12, align: "center", style: null, children: null };
      const Stack = tmp8(5924).Stack;
      if ("pending" === state) {
        obj16.style = tmp4.loadingCard;
        const obj17 = { application: shared.application, size: PX_48, radius: nativeDefault.radii.sm };
        const tmp2Result7 = ConjureAppSheetIconDefault;
        const items7 = [closure_7(tmp2Result7, obj17), , , ];
        const obj18 = { variant: "body-md/medium", color: "text-strong", accessibilityLiveRegion: "polite", children: tmp7.label };
        items7[1] = closure_7(onClose(5925).Text, obj18);
        const obj19 = { style: tmp4.progressTrack, accessible: true, accessibilityRole: "progressbar", accessibilityLabel: tmp7.label, accessibilityValue: range, children: closure_7(closure_4, obj20) };
        range = { min: 0, max: 100, now: tmp7.progress };
        obj20 = { style: items8 };
        items8 = [tmp4.progressFill, ];
        const _HermesInternal = HermesInternal;
        items8[1] = { width: "" + tmp7.progress + "%" };
        const obj21 = { width: "" + tmp7.progress + "%" };
        items7[2] = closure_7(closure_4, obj19);
        let tmp17Result5 = null;
        if (tmp7.showSlowHint) {
          const obj22 = { variant: "body-xs/normal", color: "text-muted", style: tmp4.hint, children: intl7.string(_modDef4499.N6PmyL) };
          const Text4 = tmp8(5925).Text;
          intl7 = tmp8(1114).intl;
          tmp17Result5 = tmp17(Text4, obj22);
        }
        items7[3] = tmp17Result5;
        obj16.children = items7;
        tmp23 = obj16;
      } else {
        obj16.style = tmp4.notice;
        const Text3 = tmp8(5925).Text;
        const intl5 = tmp8(1114).intl;
        const string3 = intl5.string;
        const tmp2Result8 = _modDef4499;
        const obj23 = { variant: "body-md/normal", color: "text-default", accessibilityRole: "alert", children: string3(demo ? tmp2Result8.X0c9Bw : tmp2Result8.yP8QfR) };
        const items9 = [closure_7(Text3, obj23), ];
        const obj24 = { variant: "secondary", size: "sm", text: intl6.string(onClose(1114).t["5911Lb"]), onPress: retry };
        const Button2 = tmp8(5939).Button;
        intl6 = tmp8(1114).intl;
        items9[1] = closure_7(Button2, obj24);
        obj16.children = items9;
        tmp23 = obj16;
      }
      tmp17Result4 = tmp15(Stack, tmp23);
    }
    const obj25 = { children: items4 };
    items4[1] = closure_7(closure_4, obj10);
    return closure_8(closure_4, obj25);
  }
  tmp17Result = null;
  if (!demo) {
    tmp17Result = null;
    if (null != tmp10) {
      let stringResult = sharedFrameDestinationLabel;
      const Button = tmp8(5939).Button;
      if (sharedFrameDestinationLabel == null) {
        const intl3 = tmp8(1114).intl;
        stringResult = intl3.string(tmp8(1114).t["Cia+A8"]);
      }
      const obj26 = {
        variant: "primary",
        size: "sm",
        text: stringResult,
        onPress() {
              if (onClose != null) {
                tmp();
              }
              closure_1();
            }
      };
      tmp17Result = tmp17(Button, obj26);
    }
  }
};
export function ConjureShareIncludes(shared) {
  let closure_0;
  let intl;
  let items;
  shared = shared.shared;
  let tmp = closure_11();
  _require = tmp;
  let tmp3 = dependencyMap;
  const arr = conjureShareIncludesDefault(shared.project, shared.application.name);
  let tmp4 = null;
  if (0 !== arr.length) {
    let tmp5 = closure_8;
    let obj = { spacing: tmp2(575).space.PX_8, children: items };
    let Stack = require("Stack/Stack").Stack;
    let obj2 = { variant: "body-sm/medium", color: "text-subtle", children: intl.string(tmp2(4499).BqNMms) };
    const Text = require("Text/Text").Text;
    intl = require("intl").intl;
    items = [closure_7(Text, obj2), ];
    let obj3 = {
      style: tmp.rows,
      children: arr.map((label) => {
          let hint;
          let icon;
          let items;
          ({ icon, hint } = label);
          label = label.label;
          const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, style: closure_0.row, children: items };
          const tmp3 = conjurePublishIncludeIcons.INCLUDE_ICONS[icon];
          const Stack = Stack_Stack.Stack;
          items = [, , ];
          const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
          items[0] = metroImportDefault(tmp3, obj2);
          const obj3 = { variant: "body-md/medium", color: "text-default", style: closure_0.name, lineClamp: 1, children: label };
          items[1] = metroImportDefault(Text_Text.Text, obj3);
          let tmp5Result = null;
          const tmp4 = metroImportAll;
          const tmp5 = metroImportDefault;
          if (null != hint) {
            const obj4 = { variant: "body-xs/normal", color: "text-subtle", children: hint };
            tmp5Result = tmp5(Text_Text.Text, obj4);
          }
          items[2] = tmp5Result;
          return tmp4(Stack, obj, icon);
        })
    };
    items[1] = closure_7(closure_4, obj3);
    tmp4 = closure_8(Stack, obj);
  }
  return tmp4;
}
