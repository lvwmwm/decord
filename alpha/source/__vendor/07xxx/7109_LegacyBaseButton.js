// Module ID: 7109
// Function ID: 7110
// Name: LegacyBaseButton
// Dependencies: [7110, 7117, 7232, 7234, 7235, 7237, 7249, 7250, 7256, 7233, 7150, 7148, 7134, 7239, 7147, 7152, 7146, 7257, 7258, 7135, 7259, 7260, 7114]

// Module 7109 (LegacyBaseButton)
import State from "State" /* 7114 */;
import BaseButton from "BaseButton" /* 7117 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7134 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7135 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7146 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7147 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7148 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7150 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7152 */;
import LegacyRawButton from "LegacyRawButton" /* 7232 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7233 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7234 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7235 */;
import _modDef7237 from "module_7237" /* 7237 */;
import GestureObjects from "GestureObjects" /* 7239 */;
import LegacyText from "LegacyText" /* 7249 */;
import _mod7250 from "module_7250" /* 7250 */;
import Directions from "Directions" /* 7256 */;
import createHandler from "createHandler" /* 7257 */;
import createHandler2 from "createHandler" /* 7258 */;
import HoverEffect from "HoverEffect" /* 7259 */;
import PointerType from "PointerType" /* 7260 */;
import initialize_mod from "initialize" /* 7110 */;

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
export const LegacyPressable = _modDef7237;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7250.TouchableHighlight;
export const TouchableNativeFeedback = _mod7250.TouchableNativeFeedback;
export const TouchableOpacity = _mod7250.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7250.TouchableWithoutFeedback;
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
