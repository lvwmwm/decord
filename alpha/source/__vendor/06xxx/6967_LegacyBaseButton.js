// Module ID: 6967
// Function ID: 6968
// Name: LegacyBaseButton
// Dependencies: [6968, 6975, 7090, 7092, 7093, 7095, 7107, 7108, 7114, 7091, 7008, 7006, 6992, 7097, 7005, 7010, 7004, 7115, 7116, 6993, 7117, 7118, 6972]

// Module 6967 (LegacyBaseButton)
import State from "State" /* 6972 */;
import BaseButton from "BaseButton" /* 6975 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6992 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6993 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7004 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7005 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7006 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7008 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7010 */;
import LegacyRawButton from "LegacyRawButton" /* 7090 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7091 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7092 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7093 */;
import _modDef7095 from "module_7095" /* 7095 */;
import GestureObjects from "GestureObjects" /* 7097 */;
import LegacyText from "LegacyText" /* 7107 */;
import _mod7108 from "module_7108" /* 7108 */;
import Directions from "Directions" /* 7114 */;
import createHandler from "createHandler" /* 7115 */;
import createHandler2 from "createHandler" /* 7116 */;
import HoverEffect from "HoverEffect" /* 7117 */;
import PointerType from "PointerType" /* 7118 */;
import initialize_mod from "initialize" /* 6968 */;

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
export const LegacyPressable = _modDef7095;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7108.TouchableHighlight;
export const TouchableNativeFeedback = _mod7108.TouchableNativeFeedback;
export const TouchableOpacity = _mod7108.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7108.TouchableWithoutFeedback;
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
