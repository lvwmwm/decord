// Module ID: 5304
// Function ID: 5305
// Name: LegacyBaseButton
// Dependencies: [5305, 5312, 5427, 5429, 5430, 5432, 5444, 5445, 5451, 5428, 5345, 5343, 5329, 5434, 5342, 5347, 5341, 5452, 5453, 5330, 5454, 5455, 5309]

// Module 5304 (LegacyBaseButton)
import State from "State" /* 5309 */;
import BaseButton from "BaseButton" /* 5312 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 5329 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 5330 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 5341 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 5342 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 5343 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 5345 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 5347 */;
import LegacyRawButton from "LegacyRawButton" /* 5427 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 5428 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 5429 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 5430 */;
import _modDef5432 from "module_5432" /* 5432 */;
import GestureObjects from "GestureObjects" /* 5434 */;
import LegacyText from "LegacyText" /* 5444 */;
import _mod5445 from "module_5445" /* 5445 */;
import Directions from "Directions" /* 5451 */;
import createHandler from "createHandler" /* 5452 */;
import createHandler2 from "createHandler" /* 5453 */;
import HoverEffect from "HoverEffect" /* 5454 */;
import PointerType from "PointerType" /* 5455 */;
import initialize_mod from "initialize" /* 5305 */;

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
export const LegacyPressable = _modDef5432;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod5445.TouchableHighlight;
export const TouchableNativeFeedback = _mod5445.TouchableNativeFeedback;
export const TouchableOpacity = _mod5445.TouchableOpacity;
export const TouchableWithoutFeedback = _mod5445.TouchableWithoutFeedback;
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
