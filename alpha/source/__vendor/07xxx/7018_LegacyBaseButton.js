// Module ID: 7018
// Function ID: 7019
// Name: LegacyBaseButton
// Dependencies: [7019, 7026, 7141, 7143, 7144, 7146, 7158, 7159, 7165, 7142, 7059, 7057, 7043, 7148, 7056, 7061, 7055, 7166, 7167, 7044, 7168, 7169, 7023]

// Module 7018 (LegacyBaseButton)
import State from "State" /* 7023 */;
import BaseButton from "BaseButton" /* 7026 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7043 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7044 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7055 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7056 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7057 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7059 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7061 */;
import LegacyRawButton from "LegacyRawButton" /* 7141 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7142 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7143 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7144 */;
import _modDef7146 from "module_7146" /* 7146 */;
import GestureObjects from "GestureObjects" /* 7148 */;
import LegacyText from "LegacyText" /* 7158 */;
import _mod7159 from "module_7159" /* 7159 */;
import Directions from "Directions" /* 7165 */;
import createHandler from "createHandler" /* 7166 */;
import createHandler2 from "createHandler" /* 7167 */;
import HoverEffect from "HoverEffect" /* 7168 */;
import PointerType from "PointerType" /* 7169 */;
import initialize_mod from "initialize" /* 7019 */;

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
export const LegacyPressable = _modDef7146;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7159.TouchableHighlight;
export const TouchableNativeFeedback = _mod7159.TouchableNativeFeedback;
export const TouchableOpacity = _mod7159.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7159.TouchableWithoutFeedback;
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
