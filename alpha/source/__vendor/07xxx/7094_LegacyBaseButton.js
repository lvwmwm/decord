// Module ID: 7094
// Function ID: 7095
// Name: LegacyBaseButton
// Dependencies: [7095, 7102, 7217, 7219, 7220, 7222, 7234, 7235, 7241, 7218, 7135, 7133, 7119, 7224, 7132, 7137, 7131, 7242, 7243, 7120, 7244, 7245, 7099]

// Module 7094 (LegacyBaseButton)
import State from "State" /* 7099 */;
import BaseButton from "BaseButton" /* 7102 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7119 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7120 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7131 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7132 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7133 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7135 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7137 */;
import LegacyRawButton from "LegacyRawButton" /* 7217 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7218 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7219 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7220 */;
import _modDef7222 from "module_7222" /* 7222 */;
import GestureObjects from "GestureObjects" /* 7224 */;
import LegacyText from "LegacyText" /* 7234 */;
import _mod7235 from "module_7235" /* 7235 */;
import Directions from "Directions" /* 7241 */;
import createHandler from "createHandler" /* 7242 */;
import createHandler2 from "createHandler" /* 7243 */;
import HoverEffect from "HoverEffect" /* 7244 */;
import PointerType from "PointerType" /* 7245 */;
import initialize_mod from "initialize" /* 7095 */;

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
export const LegacyPressable = _modDef7222;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7235.TouchableHighlight;
export const TouchableNativeFeedback = _mod7235.TouchableNativeFeedback;
export const TouchableOpacity = _mod7235.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7235.TouchableWithoutFeedback;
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
