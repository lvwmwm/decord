// Module ID: 6984
// Function ID: 6985
// Name: LegacyBaseButton
// Dependencies: [6985, 6992, 7107, 7109, 7110, 7112, 7124, 7125, 7131, 7108, 7025, 7023, 7009, 7114, 7022, 7027, 7021, 7132, 7133, 7010, 7134, 7135, 6989]

// Module 6984 (LegacyBaseButton)
import State from "State" /* 6989 */;
import BaseButton from "BaseButton" /* 6992 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7009 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7010 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7021 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7022 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7023 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7025 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7027 */;
import LegacyRawButton from "LegacyRawButton" /* 7107 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7108 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7109 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7110 */;
import _modDef7112 from "module_7112" /* 7112 */;
import GestureObjects from "GestureObjects" /* 7114 */;
import LegacyText from "LegacyText" /* 7124 */;
import _mod7125 from "module_7125" /* 7125 */;
import Directions from "Directions" /* 7131 */;
import createHandler from "createHandler" /* 7132 */;
import createHandler2 from "createHandler" /* 7133 */;
import HoverEffect from "HoverEffect" /* 7134 */;
import PointerType from "PointerType" /* 7135 */;
import initialize_mod from "initialize" /* 6985 */;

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
export const LegacyPressable = _modDef7112;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7125.TouchableHighlight;
export const TouchableNativeFeedback = _mod7125.TouchableNativeFeedback;
export const TouchableOpacity = _mod7125.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7125.TouchableWithoutFeedback;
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
