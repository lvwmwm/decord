// Module ID: 6926
// Function ID: 6927
// Name: LegacyBaseButton
// Dependencies: [6927, 6934, 7049, 7051, 7052, 7054, 7066, 7067, 7073, 7050, 6967, 6965, 6951, 7056, 6964, 6969, 6963, 7074, 7075, 6952, 7076, 7077, 6931]

// Module 6926 (LegacyBaseButton)
import State from "State" /* 6931 */;
import BaseButton from "BaseButton" /* 6934 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6951 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6952 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 6963 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 6964 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 6965 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 6967 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 6969 */;
import LegacyRawButton from "LegacyRawButton" /* 7049 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7050 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7051 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7052 */;
import _modDef7054 from "module_7054" /* 7054 */;
import GestureObjects from "GestureObjects" /* 7056 */;
import LegacyText from "LegacyText" /* 7066 */;
import _mod7067 from "module_7067" /* 7067 */;
import Directions from "Directions" /* 7073 */;
import createHandler from "createHandler" /* 7074 */;
import createHandler2 from "createHandler" /* 7075 */;
import HoverEffect from "HoverEffect" /* 7076 */;
import PointerType from "PointerType" /* 7077 */;
import initialize_mod from "initialize" /* 6927 */;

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
export const LegacyPressable = _modDef7054;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7067.TouchableHighlight;
export const TouchableNativeFeedback = _mod7067.TouchableNativeFeedback;
export const TouchableOpacity = _mod7067.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7067.TouchableWithoutFeedback;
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
