// Module ID: 7023
// Function ID: 7024
// Name: LegacyBaseButton
// Dependencies: [7024, 7031, 7146, 7148, 7149, 7151, 7163, 7164, 7170, 7147, 7064, 7062, 7048, 7153, 7061, 7066, 7060, 7171, 7172, 7049, 7173, 7174, 7028]

// Module 7023 (LegacyBaseButton)
import State from "State" /* 7028 */;
import BaseButton from "BaseButton" /* 7031 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7048 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7049 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7060 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7061 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7062 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7064 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7066 */;
import LegacyRawButton from "LegacyRawButton" /* 7146 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7147 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7148 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7149 */;
import _modDef7151 from "module_7151" /* 7151 */;
import GestureObjects from "GestureObjects" /* 7153 */;
import LegacyText from "LegacyText" /* 7163 */;
import _mod7164 from "module_7164" /* 7164 */;
import Directions from "Directions" /* 7170 */;
import createHandler from "createHandler" /* 7171 */;
import createHandler2 from "createHandler" /* 7172 */;
import HoverEffect from "HoverEffect" /* 7173 */;
import PointerType from "PointerType" /* 7174 */;
import initialize_mod from "initialize" /* 7024 */;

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
export const LegacyPressable = _modDef7151;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7164.TouchableHighlight;
export const TouchableNativeFeedback = _mod7164.TouchableNativeFeedback;
export const TouchableOpacity = _mod7164.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7164.TouchableWithoutFeedback;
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
