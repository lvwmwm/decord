// Module ID: 6969
// Function ID: 6970
// Name: LegacyBaseButton
// Dependencies: [6970, 6977, 7092, 7094, 7095, 7097, 7109, 7110, 7116, 7093, 7010, 7008, 6994, 7099, 7007, 7012, 7006, 7117, 7118, 6995, 7119, 7120, 6974]

// Module 6969 (LegacyBaseButton)
import State from "State" /* 6974 */;
import BaseButton from "BaseButton" /* 6977 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6994 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6995 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7006 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7007 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7008 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7010 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7012 */;
import LegacyRawButton from "LegacyRawButton" /* 7092 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7093 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7094 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7095 */;
import _modDef7097 from "module_7097" /* 7097 */;
import GestureObjects from "GestureObjects" /* 7099 */;
import LegacyText from "LegacyText" /* 7109 */;
import _mod7110 from "module_7110" /* 7110 */;
import Directions from "Directions" /* 7116 */;
import createHandler from "createHandler" /* 7117 */;
import createHandler2 from "createHandler" /* 7118 */;
import HoverEffect from "HoverEffect" /* 7119 */;
import PointerType from "PointerType" /* 7120 */;
import initialize_mod from "initialize" /* 6970 */;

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
export const LegacyPressable = _modDef7097;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7110.TouchableHighlight;
export const TouchableNativeFeedback = _mod7110.TouchableNativeFeedback;
export const TouchableOpacity = _mod7110.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7110.TouchableWithoutFeedback;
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
