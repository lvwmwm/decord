// Module ID: 19698
// Function ID: 19699
// Name: ConjureEditorIconButton
// Dependencies: [109, 19, 17, 21, 575, 1662, 5398, 5945, 5946, 2]
// Exports: default

// Module 19698 (ConjureEditorIconButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import ButtonConstants from "ButtonConstants" /* 5945 */;
import ButtonHooks from "ButtonHooks" /* 5946 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const module_1662 = _mod1662;

let size;
let closure_3 = ["style"];
const Pressable = react_native.Pressable;
const jsx = Fragment.jsx;
let obj = { lg: nativeDefault.space.PX_48 - nativeDefault.space.PX_4 };
let closure_6 = module_1662.createAnimatedComponent(Pressable);
let createStyles = createStyles_mod;
let obj2 = { button: size };
size = { width: obj.lg, height: obj.lg, borderRadius: nativeDefault.radii.lg, borderWidth: ButtonConstants.BUTTON_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, alignItems: "center", justifyContent: "center" };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_LEDGE);
let closure_7 = createStyles(obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorIconButton.tsx");

export default function ConjureEditorIconButton(arg0) {
  let IconComponent;
  let accessibilityLabel;
  let onPress;
  ({ IconComponent, onPress, accessibilityLabel } = arg0);
  const tmp = closure_7();
  const obj = _mod1662;
  const sharedValue = obj.useSharedValue(0);
  const obj2 = ButtonHooks;
  const buttonPressAnimationProps = obj2.useButtonPressAnimationProps(sharedValue);
  const style = buttonPressAnimationProps.style;
  const merged = Object.assign(_objectWithoutProperties(buttonPressAnimationProps, closure_3));
  const items = [tmp.button, style];
  return <closure_6 style={items} onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel}><IconComponent size="refresh_sm" color={nativeDefault.colors.ICON_STRONG} /></closure_6>;
};
export const CONJURE_EDITOR_BUTTON_SIZES = obj;
