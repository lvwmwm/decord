// Module ID: 7187
// Function ID: 7188
// Name: LegacyBaseButton
// Dependencies: [7188, 7195, 7310, 7312, 7313, 7315, 7327, 7328, 7334, 7311, 7228, 7226, 7212, 7317, 7225, 7230, 7224, 7335, 7336, 7213, 7337, 7338, 7192]

// Module 7187 (LegacyBaseButton)
import State from "State" /* 7192 */;
import BaseButton from "BaseButton" /* 7195 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7212 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7213 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7224 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7225 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7226 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7228 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7230 */;
import LegacyRawButton from "LegacyRawButton" /* 7310 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7311 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7312 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7313 */;
import _modDef7315 from "module_7315" /* 7315 */;
import GestureObjects from "GestureObjects" /* 7317 */;
import LegacyText from "LegacyText" /* 7327 */;
import _mod7328 from "module_7328" /* 7328 */;
import Directions from "Directions" /* 7334 */;
import createHandler from "createHandler" /* 7335 */;
import createHandler2 from "createHandler" /* 7336 */;
import HoverEffect from "HoverEffect" /* 7337 */;
import PointerType from "PointerType" /* 7338 */;
import initialize_mod from "initialize" /* 7188 */;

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
export const LegacyPressable = _modDef7315;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7328.TouchableHighlight;
export const TouchableNativeFeedback = _mod7328.TouchableNativeFeedback;
export const TouchableOpacity = _mod7328.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7328.TouchableWithoutFeedback;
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
