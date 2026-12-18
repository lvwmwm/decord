// Module ID: 7024
// Function ID: 7025
// Name: LegacyBaseButton
// Dependencies: [7025, 7032, 7147, 7149, 7150, 7152, 7164, 7165, 7171, 7148, 7065, 7063, 7049, 7154, 7062, 7067, 7061, 7172, 7173, 7050, 7174, 7175, 7029]

// Module 7024 (LegacyBaseButton)
import State from "State" /* 7029 */;
import BaseButton from "BaseButton" /* 7032 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7049 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7050 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7061 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7062 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7063 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7065 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7067 */;
import LegacyRawButton from "LegacyRawButton" /* 7147 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7148 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7149 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7150 */;
import _modDef7152 from "module_7152" /* 7152 */;
import GestureObjects from "GestureObjects" /* 7154 */;
import LegacyText from "LegacyText" /* 7164 */;
import _mod7165 from "module_7165" /* 7165 */;
import Directions from "Directions" /* 7171 */;
import createHandler from "createHandler" /* 7172 */;
import createHandler2 from "createHandler" /* 7173 */;
import HoverEffect from "HoverEffect" /* 7174 */;
import PointerType from "PointerType" /* 7175 */;
import initialize_mod from "initialize" /* 7025 */;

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
export const LegacyPressable = _modDef7152;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7165.TouchableHighlight;
export const TouchableNativeFeedback = _mod7165.TouchableNativeFeedback;
export const TouchableOpacity = _mod7165.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7165.TouchableWithoutFeedback;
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
