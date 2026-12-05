// Module ID: 6993
// Function ID: 6994
// Name: LegacyBaseButton
// Dependencies: [6994, 7001, 7116, 7118, 7119, 7121, 7133, 7134, 7140, 7117, 7034, 7032, 7018, 7123, 7031, 7036, 7030, 7141, 7142, 7019, 7143, 7144, 6998]

// Module 6993 (LegacyBaseButton)
import State from "State" /* 6998 */;
import BaseButton from "BaseButton" /* 7001 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7018 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7019 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7030 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7031 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7032 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7034 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7036 */;
import LegacyRawButton from "LegacyRawButton" /* 7116 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7117 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7118 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7119 */;
import _modDef7121 from "module_7121" /* 7121 */;
import GestureObjects from "GestureObjects" /* 7123 */;
import LegacyText from "LegacyText" /* 7133 */;
import _mod7134 from "module_7134" /* 7134 */;
import Directions from "Directions" /* 7140 */;
import createHandler from "createHandler" /* 7141 */;
import createHandler2 from "createHandler" /* 7142 */;
import HoverEffect from "HoverEffect" /* 7143 */;
import PointerType from "PointerType" /* 7144 */;
import initialize_mod from "initialize" /* 6994 */;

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
export const LegacyPressable = _modDef7121;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7134.TouchableHighlight;
export const TouchableNativeFeedback = _mod7134.TouchableNativeFeedback;
export const TouchableOpacity = _mod7134.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7134.TouchableWithoutFeedback;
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
