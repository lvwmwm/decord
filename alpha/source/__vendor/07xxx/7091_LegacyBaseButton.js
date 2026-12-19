// Module ID: 7091
// Function ID: 7092
// Name: LegacyBaseButton
// Dependencies: [7092, 7099, 7214, 7216, 7217, 7219, 7231, 7232, 7238, 7215, 7132, 7130, 7116, 7221, 7129, 7134, 7128, 7239, 7240, 7117, 7241, 7242, 7096]

// Module 7091 (LegacyBaseButton)
import State from "State" /* 7096 */;
import BaseButton from "BaseButton" /* 7099 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7116 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7117 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7128 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7129 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7130 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7132 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7134 */;
import LegacyRawButton from "LegacyRawButton" /* 7214 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7215 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7216 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7217 */;
import _modDef7219 from "module_7219" /* 7219 */;
import GestureObjects from "GestureObjects" /* 7221 */;
import LegacyText from "LegacyText" /* 7231 */;
import _mod7232 from "module_7232" /* 7232 */;
import Directions from "Directions" /* 7238 */;
import createHandler from "createHandler" /* 7239 */;
import createHandler2 from "createHandler" /* 7240 */;
import HoverEffect from "HoverEffect" /* 7241 */;
import PointerType from "PointerType" /* 7242 */;
import initialize_mod from "initialize" /* 7092 */;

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
export const LegacyPressable = _modDef7219;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7232.TouchableHighlight;
export const TouchableNativeFeedback = _mod7232.TouchableNativeFeedback;
export const TouchableOpacity = _mod7232.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7232.TouchableWithoutFeedback;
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
