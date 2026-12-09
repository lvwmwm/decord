// Module ID: 5361
// Function ID: 5362
// Name: LegacyBaseButton
// Dependencies: [5362, 5369, 5484, 5486, 5487, 5489, 5501, 5502, 5508, 5485, 5402, 5400, 5386, 5491, 5399, 5404, 5398, 5509, 5510, 5387, 5511, 5512, 5366]

// Module 5361 (LegacyBaseButton)
import State from "State" /* 5366 */;
import BaseButton from "BaseButton" /* 5369 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5386 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 5387 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 5398 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 5399 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 5400 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 5402 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 5404 */;
import LegacyRawButton from "LegacyRawButton" /* 5484 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 5485 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 5486 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 5487 */;
import _modDef5489 from "module_5489" /* 5489 */;
import GestureObjects from "GestureObjects" /* 5491 */;
import LegacyText from "LegacyText" /* 5501 */;
import _mod5502 from "module_5502" /* 5502 */;
import Directions from "Directions" /* 5508 */;
import createHandler from "createHandler" /* 5509 */;
import createHandler2 from "createHandler" /* 5510 */;
import HoverEffect from "HoverEffect" /* 5511 */;
import PointerType from "PointerType" /* 5512 */;
import initialize_mod from "initialize" /* 5362 */;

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
export const LegacyPressable = _modDef5489;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod5502.TouchableHighlight;
export const TouchableNativeFeedback = _mod5502.TouchableNativeFeedback;
export const TouchableOpacity = _mod5502.TouchableOpacity;
export const TouchableWithoutFeedback = _mod5502.TouchableWithoutFeedback;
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
