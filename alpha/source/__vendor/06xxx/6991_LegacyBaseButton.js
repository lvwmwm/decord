// Module ID: 6991
// Function ID: 6992
// Name: LegacyBaseButton
// Dependencies: [6992, 6999, 7114, 7116, 7117, 7119, 7131, 7132, 7138, 7115, 7032, 7030, 7016, 7121, 7029, 7034, 7028, 7139, 7140, 7017, 7141, 7142, 6996]

// Module 6991 (LegacyBaseButton)
import State from "State" /* 6996 */;
import BaseButton from "BaseButton" /* 6999 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7016 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7017 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7028 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7029 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7030 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7032 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7034 */;
import LegacyRawButton from "LegacyRawButton" /* 7114 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7115 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7116 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7117 */;
import _modDef7119 from "module_7119" /* 7119 */;
import GestureObjects from "GestureObjects" /* 7121 */;
import LegacyText from "LegacyText" /* 7131 */;
import _mod7132 from "module_7132" /* 7132 */;
import Directions from "Directions" /* 7138 */;
import createHandler from "createHandler" /* 7139 */;
import createHandler2 from "createHandler" /* 7140 */;
import HoverEffect from "HoverEffect" /* 7141 */;
import PointerType from "PointerType" /* 7142 */;
import initialize_mod from "initialize" /* 6992 */;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in BaseButton) {
  exports[key10017] = BaseButton[key10017];
  continue;
}
const LegacyRawButton_export = LegacyRawButton.LegacyRawButton;
const LegacyRefreshControl_export = LegacyRefreshControl.LegacyRefreshControl;
const LegacyText_export = LegacyText.LegacyText;
const Directions_export = Directions.Directions;
const HoverEffect_export = HoverEffect.HoverEffect;
const PointerType_export = PointerType.PointerType;
const State_export = State.State;

export const LegacyBaseButton = LegacyRawButton.LegacyBaseButton;
export const LegacyBorderlessButton = LegacyRawButton.LegacyBorderlessButton;
export { LegacyRawButton_export as LegacyRawButton };
export const LegacyRectButton = LegacyRawButton.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyRefreshControl.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyRefreshControl.LegacyFlatList;
export { LegacyRefreshControl_export as LegacyRefreshControl };
export const LegacyScrollView = LegacyRefreshControl.LegacyScrollView;
export const LegacySwitch = LegacyRefreshControl.LegacySwitch;
export const LegacyTextInput = LegacyRefreshControl.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7119;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7132.TouchableHighlight;
export const TouchableNativeFeedback = _mod7132.TouchableNativeFeedback;
export const TouchableOpacity = _mod7132.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7132.TouchableWithoutFeedback;
export { Directions_export as Directions };
export const legacy_createNativeWrapper = createNativeWrapperDefault;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = forceTouchGestureHandlerProps.ForceTouchGestureHandler;
export const MouseButton = baseGestureHandlerProps.MouseButton;
export const Gesture = GestureObjects.GestureObjects;
export const LongPressGestureHandler = longPressGestureHandlerProps.LongPressGestureHandler;
export const NativeViewGestureHandler = nativeViewGestureHandlerProps.NativeViewGestureHandler;
export const PanGestureHandler = panGestureHandlerProps.PanGestureHandler;
export const PinchGestureHandler = createHandler.PinchGestureHandler;
export const RotationGestureHandler = createHandler2.RotationGestureHandler;
export const TapGestureHandler = tapGestureHandlerProps.TapGestureHandler;
export { HoverEffect_export as HoverEffect };
export { PointerType_export as PointerType };
export { State_export as State };
