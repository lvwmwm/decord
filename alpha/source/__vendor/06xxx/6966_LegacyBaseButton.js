// Module ID: 6966
// Function ID: 6967
// Name: LegacyBaseButton
// Dependencies: [6967, 6974, 7089, 7091, 7092, 7094, 7106, 7107, 7113, 7090, 7007, 7005, 6991, 7096, 7004, 7009, 7003, 7114, 7115, 6992, 7116, 7117, 6971]

// Module 6966 (LegacyBaseButton)
import State from "State" /* 6971 */;
import BaseButton from "BaseButton" /* 6974 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6991 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6992 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7003 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7004 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7005 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7007 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7009 */;
import LegacyRawButton from "LegacyRawButton" /* 7089 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7090 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7091 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7092 */;
import _modDef7094 from "module_7094" /* 7094 */;
import GestureObjects from "GestureObjects" /* 7096 */;
import LegacyText from "LegacyText" /* 7106 */;
import _mod7107 from "module_7107" /* 7107 */;
import Directions from "Directions" /* 7113 */;
import createHandler from "createHandler" /* 7114 */;
import createHandler2 from "createHandler" /* 7115 */;
import HoverEffect from "HoverEffect" /* 7116 */;
import PointerType from "PointerType" /* 7117 */;
import initialize_mod from "initialize" /* 6967 */;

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
export const LegacyPressable = _modDef7094;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7107.TouchableHighlight;
export const TouchableNativeFeedback = _mod7107.TouchableNativeFeedback;
export const TouchableOpacity = _mod7107.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7107.TouchableWithoutFeedback;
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
