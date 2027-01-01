// Module ID: 19697
// Function ID: 19698
// Name: ConjureEditorFooter
// Dependencies: [109, 19, 17, 21, 1662, 575, 5945, 5398, 19698, 5917, 15222, 7998, 1114, 4499, 5926, 5946, 8088, 5953, 15213, 11378, 19655, 2]
// Exports: default

// Module 19697 (ConjureEditorFooter)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import ButtonConstants from "ButtonConstants" /* 5945 */;
import ConjureShimmerDefault from "ConjureShimmer" /* 11378 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 15213 */;
import useConjureActivityLineDefault from "useConjureActivityLine" /* 15222 */;
import ExperimentalDirectSelectIcon2 from "ExperimentalDirectSelectIcon" /* 19655 */;
import ConjureEditorIconButton from "ConjureEditorIconButton" /* 19698 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import module_1662 from "module_1662" /* 1662 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureEditorIconButtonDefault = ConjureEditorIconButton;
let dependencyMap, importDefault;

let c10;
let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect1;
let size;
let closure_3 = ["style"];
const Pressable = react_native.Pressable;
let View = react_native.View;
({ jsx: metroImportAll, Fragment: c9, jsxs: c10 } = Fragment);
let closure_11 = module_1662.createAnimatedComponent(Pressable);
const PX_32 = nativeDefault.space.PX_32;
const rect = { top: ButtonConstants.BUTTON_BORDER_WIDTH, bottom: ButtonConstants.BUTTON_BORDER_WIDTH, right: ButtonConstants.BUTTON_BORDER_WIDTH, left: 0 };
let items = [nativeDefault.unsafe_rawColors.ILLO_BLUE_40, nativeDefault.unsafe_rawColors.ILLO_PINK_40];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
let createStyles = createStyles_mod;
let obj = { footer: obj2, prompt: obj3, workingTint: rect1, promptPress: obj4, promptPressWithAnnotate: obj5, promptText: { flex: 1 }, statusLine: { flex: 1, minWidth: 0, overflow: "hidden" }, annotateButton: obj6, annotateInner: size, annotateInnerActive: obj7, annotateInnerPressed: { opacity: 0.7 }, annotateInnerDisabled: { opacity: 0.4 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg, borderWidth: ButtonConstants.BUTTON_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, overflow: "hidden" };
rect1 = { position: "absolute", top: -ButtonConstants.BUTTON_BORDER_WIDTH, bottom: -ButtonConstants.BUTTON_BORDER_WIDTH, left: -ButtonConstants.BUTTON_BORDER_WIDTH, right: -ButtonConstants.BUTTON_BORDER_WIDTH, opacity: 0.16 };
obj4 = { flex: 1, minWidth: 0, alignSelf: "stretch", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_12 };
obj5 = { paddingRight: nativeDefault.space.PX_4 };
obj6 = { width: ButtonConstants.MINIMUM_HIT_AREA, minHeight: ConjureEditorIconButton.CONJURE_EDITOR_BUTTON_SIZES.lg - 2 * ButtonConstants.BUTTON_BORDER_WIDTH, alignSelf: "stretch", alignItems: "center", justifyContent: "center", flexShrink: 0 };
size = { width: PX_32, height: PX_32, borderRadius: nativeDefault.radii.sm, alignItems: "center", justifyContent: "center" };
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_16 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorFooter.tsx");

export default function ConjureEditorFooter(annotateAction) {
  let annotateInner;
  let children;
  let intl3;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let obj11;
  let obj14;
  let obj9;
  let onOpenChat;
  let onOpenMenu;
  let paused;
  let projectId;
  let tmp22Result2;
  ({ projectId, paused } = annotateAction);
  if (paused === undefined) {
    paused = false;
  }
  annotateAction = annotateAction.annotateAction;
  if (annotateAction === undefined) {
    annotateAction = null;
  }
  let publishAction = annotateAction.publishAction;
  if (publishAction === undefined) {
    publishAction = null;
  }
  dependencyMap = undefined;
  ({ onOpenMenu, onOpenChat } = annotateAction);
  const tmp3 = closure_16();
  importDefault = tmp3;
  const tmp4 = annotateAction;
  let tmp5 = dependencyMap;
  let obj = annotateAction(5917);
  const token = obj.useToken(nativeDefault.colors.TEXT_BRAND);
  const tmp8 = useConjureActivityLineDefault(projectId);
  dependencyMap = tmp8;
  const tmp4Result = tmp4(7998);
  const tmp11 = null != tmp4Result.useConjureProjectBadge(projectId) && null == tmp8;
  const intl = tmp4(1114).intl;
  const stringResult = intl.string(_modDef4499.vq1Qlq);
  let tmp13 = tmp8;
  if (null == tmp8) {
    let combined = stringResult;
    if (tmp11) {
      const intl2 = tmp4(1114).intl;
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + ", " + intl2.string(tmp6(4499)["N+3Pzk"]);
    }
    tmp13 = combined;
  }
  items = [tmp8];
  const callback = react.useCallback(() => {
    const obj = { variant: "body-sm/normal", color: "text-strong", lineClamp: 1, ellipsizeMode: "tail", children };
    return metroImportAll(Text_Text.Text, obj);
  }, items);
  const tmp4Result3 = tmp4(1662);
  const sharedValue = tmp4Result3.useSharedValue(0);
  const tmp4Result4 = tmp4(5946);
  const buttonPressAnimationProps = tmp4Result4.useButtonPressAnimationProps(sharedValue);
  const style = buttonPressAnimationProps.style;
  let obj2 = { style: tmp3.footer, children: items1 };
  const obj3 = { IconComponent: tmp4(8088).MoreHorizontalIcon, onPress: onOpenMenu, accessibilityLabel: intl3.string(tmp4(1114).t["UKOtz+"]) };
  const tmp19 = _objectWithoutProperties(buttonPressAnimationProps, closure_3);
  const tmp6Result = ConjureEditorIconButtonDefault;
  intl3 = tmp4(1114).intl;
  items1 = [closure_8(tmp6Result, obj3), , ];
  const obj4 = { style: items2, children: items3 };
  items2 = [tmp3.prompt, style];
  let tmp22Result = null;
  View = tmp6(1662).View;
  if (null != tmp8) {
    const obj5 = { colors: items, start, end, style: tmp3.workingTint, pointerEvents: "none" };
    tmp22Result = tmp22(tmp6(5953), obj5);
  }
  items3 = [tmp22Result, , ];
  const obj6 = { style: items4, onPress: onOpenChat, accessibilityRole: "button", accessibilityLabel: tmp13, children: tmp22Result2 };
  const merged = Object.assign(tmp19);
  items4 = [tmp3.promptPress, null != annotateAction && null == tmp8 && tmp3.promptPressWithAnnotate];
  const tmp28 = closure_11;
  if (null != tmp8) {
    const obj7 = { children: items5 };
    const obj8 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_8(ConjureWorkingWandDefault, obj9) };
    obj9 = { size: 20, paused };
    items5 = [closure_8(View, obj8), ];
    const obj10 = { style: tmp3.statusLine, children: closure_8(ConjureShimmerDefault, obj11) };
    obj11 = { renderFace: callback, live: !paused, tint: token };
    items5[1] = closure_8(View, obj10);
    tmp22Result2 = tmp20(closure_9, obj7);
  } else {
    const obj12 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp3.promptText, children: stringResult };
    tmp22Result2 = tmp22(tmp4(5926).Text, obj12);
  }
  items3[1] = closure_8(tmp28, obj6);
  let tmp22Result3 = null;
  if (null != annotateAction && null == tmp8) {
    const obj13 = {
      style: tmp3.annotateButton,
      hitSlop: rect,
      onPress: null,
      disabled: null,
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityState: obj14,
      children(pressed) {
          let ExperimentalDirectSelectIcon;
          let obj2;
          let annotateInnerPressed = pressed.pressed;
          items = [annotateInner.annotateInner, , , ];
          let annotateInnerActive = annotateAction.active;
          const tmp2 = View;
          if (annotateInnerActive) {
            annotateInnerActive = tmp3.annotateInnerActive;
          }
          items[1] = annotateInnerActive;
          if (annotateInnerPressed) {
            annotateInnerPressed = tmp3.annotateInnerPressed;
          }
          items[2] = annotateInnerPressed;
          const tmp5 = annotateAction.disabled && annotateInner.annotateInnerDisabled;
          items[3] = tmp5;
          const obj = { style: items, children: metroImportAll(ExperimentalDirectSelectIcon, obj2) };
          ExperimentalDirectSelectIcon = ExperimentalDirectSelectIcon2.ExperimentalDirectSelectIcon;
          const active = tmp4.active;
          const colors = nativeDefault.colors;
          obj2 = { size: "refresh_sm", color: active ? colors.ICON_OVERLAY_LIGHT : colors.INTERACTIVE_ICON_DEFAULT };
          return metroImportAll(tmp2, obj);
        }
    };
    ({ onPress: obj16.onPress, disabled: obj16.disabled, accessibilityLabel: obj16.accessibilityLabel } = annotateAction);
    obj14 = { selected: null, disabled: null };
    ({ active: obj17.selected, disabled: obj17.disabled } = annotateAction);
    tmp22Result3 = tmp22(Pressable, obj13);
  }
  items3[2] = tmp22Result3;
  items1[1] = closure_10(View, obj4);
  items1[2] = publishAction;
  return closure_10(View, obj2);
};
