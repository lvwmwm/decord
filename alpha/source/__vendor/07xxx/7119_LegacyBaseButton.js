// Module ID: 7119
// Function ID: 7120
// Name: LegacyBaseButton
// Dependencies: [7120, 7127, 7242, 7244, 7245, 7247, 7259, 7260, 7266, 7243, 7160, 7158, 7144, 7249, 7157, 7162, 7156, 7267, 7268, 7145, 7269, 7270, 7124]

// Module 7119 (LegacyBaseButton)
import State from "State" /* 7124 */;
import BaseButton from "BaseButton" /* 7127 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7144 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7145 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7156 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7157 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7158 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7160 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7162 */;
import LegacyRawButton from "LegacyRawButton" /* 7242 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7243 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7244 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7245 */;
import _modDef7247 from "module_7247" /* 7247 */;
import GestureObjects from "GestureObjects" /* 7249 */;
import LegacyText from "LegacyText" /* 7259 */;
import _mod7260 from "module_7260" /* 7260 */;
import Directions from "Directions" /* 7266 */;
import createHandler from "createHandler" /* 7267 */;
import createHandler2 from "createHandler" /* 7268 */;
import HoverEffect from "HoverEffect" /* 7269 */;
import PointerType from "PointerType" /* 7270 */;
import initialize_mod from "initialize" /* 7120 */;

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
export const LegacyPressable = _modDef7247;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7260.TouchableHighlight;
export const TouchableNativeFeedback = _mod7260.TouchableNativeFeedback;
export const TouchableOpacity = _mod7260.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7260.TouchableWithoutFeedback;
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
