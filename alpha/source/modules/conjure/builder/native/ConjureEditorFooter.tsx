// Module ID: 19592
// Function ID: 19593
// Name: ConjureEditorFooter
// Dependencies: [109, 19, 17, 8034, 21, 1662, 5396, 575, 19593, 5942, 19594, 7988, 1114, 4497, 5943, 8085, 5950, 11141, 15927, 5923, 9012, 19598, 2]
// Exports: default

// Module 19592 (ConjureEditorFooter)
import nativeDefault from "native" /* 575 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ButtonConstants from "ButtonConstants" /* 5942 */;
import LinearGradientDefault from "LinearGradient" /* 5950 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import ConjureEditorIconButton from "ConjureEditorIconButton" /* 19593 */;
import useConjureActivityLineDefault from "useConjureActivityLine" /* 19594 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import module_1662 from "module_1662" /* 1662 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const ConjureEditorIconButtonDefault = ConjureEditorIconButton;

let Pressable;
let c9;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let rect;
let closure_3 = ["style"];
({ View: metroRequire, Pressable } = react_native);
const interruptTurn = ConjureConnectionStore.interruptTurn;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let closure_10 = module_1662.createAnimatedComponent(Pressable);
let createStyles = createStyles_mod;
let obj = { footer: obj2, prompt: obj3, workingTint: rect, promptPress: obj4, promptText: { flex: 1 }, statusLine: { flex: 1, overflow: "hidden" }, dotSlot: obj5 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg.size, paddingRight: nativeDefault.space.PX_6, borderWidth: ButtonConstants.BUTTON_BORDER_WIDTH, borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS, overflow: "hidden" };
rect = { position: "absolute", top: -ButtonConstants.BUTTON_BORDER_WIDTH, bottom: -ButtonConstants.BUTTON_BORDER_WIDTH, left: -ButtonConstants.BUTTON_BORDER_WIDTH, right: -ButtonConstants.BUTTON_BORDER_WIDTH, opacity: 0.16 };
obj4 = { flex: 1, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingLeft: nativeDefault.space.PX_12 };
obj5 = { width: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.sm.size, alignItems: "center", justifyContent: "center" };
let closure_11 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(projectId) {
  let intl2;
  let intl4;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let obj9;
  let onOpenChat;
  let onOpenMenu;
  let tmp16Result4;
  let tmp22;
  projectId = projectId.projectId;
  ({ onOpenMenu, onOpenChat } = projectId);
  const tmp = closure_11();
  const tmp4 = useConjureActivityLineDefault(projectId);
  const obj = projectId(7988);
  const tmp7 = null != obj.useConjureProjectBadge(projectId) && null == tmp4;
  const items = [projectId];
  const callback = react.useCallback(() => interruptTurn(projectId), items);
  const intl = tmp6(1114).intl;
  const stringResult = intl.string(_modDef4497.vq1Qlq);
  const tmp6Result = projectId(1662);
  const sharedValue = tmp6Result.useSharedValue(0);
  const tmp6Result3 = projectId(5943);
  const buttonPressAnimationProps = tmp6Result3.useButtonPressAnimationProps(sharedValue);
  const style = buttonPressAnimationProps.style;
  const obj2 = { style: tmp.footer, children: items1 };
  const tmp12 = _objectWithoutProperties(buttonPressAnimationProps, closure_3);
  const tmp6Result4 = projectId(5943);
  const buttonPillStyles = tmp6Result4.useButtonPillStyles("secondary", sharedValue);
  const obj3 = { IconComponent: projectId(8085).MoreHorizontalIcon, size: "lg", onPress: onOpenMenu, accessibilityLabel: intl2.string(projectId(1114).t["UKOtz+"]) };
  const tmp2Result = ConjureEditorIconButtonDefault;
  intl2 = tmp6(1114).intl;
  items1 = [closure_8(tmp2Result, obj3), ];
  const obj4 = { style: items2, children: items4 };
  items2 = [tmp.prompt, buttonPillStyles, style];
  let tmp16Result = null;
  const View = tmp2(1662).View;
  if (null != tmp4) {
    const obj5 = { colors: items3, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, style: tmp.workingTint };
    items3 = [, ];
    const tmp2Result3 = LinearGradientDefault;
    items3[0] = nativeDefault.unsafe_rawColors.ILLO_BLUE_40;
    items3[1] = nativeDefault.unsafe_rawColors.ILLO_PINK_40;
    tmp16Result = tmp16(tmp2Result3, obj5);
  }
  items4 = [tmp16Result, , ];
  const obj6 = { style: tmp.promptPress, onPress: onOpenChat, accessibilityRole: "button", accessibilityLabel: tmp22, children: items5 };
  const merged = Object.assign(tmp12);
  tmp22 = tmp4;
  const tmp20 = closure_10;
  if (null == tmp4) {
    let combined = stringResult;
    if (tmp7) {
      const intl3 = tmp6(1114).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl3.string(tmp2(4497)["N+3Pzk"]);
    }
    tmp22 = combined;
  }
  const obj7 = { size: "refresh_sm", color: nativeDefault.colors.ICON_MUTED };
  const MagicWandIcon = tmp6(11141).MagicWandIcon;
  items5 = [closure_8(MagicWandIcon, obj7), , ];
  if (null != tmp4) {
    const obj8 = { style: tmp.statusLine, children: closure_8(projectId(15927).AIShimmer, obj9) };
    obj9 = { text: tmp4, variant: "body-md/normal", color: "text-muted" };
    tmp16Result4 = tmp16(tmp15, obj8);
  } else {
    const obj10 = { variant: "body-md/normal", color: "text-muted", lineClamp: 1, style: tmp.promptText, children: stringResult };
    tmp16Result4 = tmp16(tmp6(5923).Text, obj10);
  }
  items5[1] = tmp16Result4;
  let tmp16Result5 = null;
  if (tmp7) {
    const obj11 = { style: tmp.dotSlot, children: closure_8(projectId(9012).IndicatorDot, { variant: "primary", size: "lg" }) };
    tmp16Result5 = tmp16(tmp15, obj11);
  }
  items5[2] = tmp16Result5;
  items4[1] = closure_9(tmp20, obj6);
  let tmp16Result6 = null;
  if (null != tmp4) {
    const obj12 = { IconComponent: projectId(19598).StopIcon, size: "sm", muted: true, onPress: callback, accessibilityLabel: intl4.string(_modDef4497.wiguT0) };
    const tmp2Result4 = ConjureEditorIconButtonDefault;
    intl4 = tmp6(1114).intl;
    tmp16Result6 = tmp16(tmp2Result4, obj12);
  }
  items4[2] = tmp16Result6;
  items1[1] = closure_9(View, obj4);
  return closure_9(closure_6, obj2);
};
