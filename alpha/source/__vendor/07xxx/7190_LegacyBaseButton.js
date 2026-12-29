// Module ID: 7190
// Function ID: 7191
// Name: LegacyBaseButton
// Dependencies: [7191, 7198, 7313, 7315, 7316, 7318, 7330, 7331, 7337, 7314, 7231, 7229, 7215, 7320, 7228, 7233, 7227, 7338, 7339, 7216, 7340, 7341, 7195]

// Module 7190 (LegacyBaseButton)
import State from "State" /* 7195 */;
import BaseButton from "BaseButton" /* 7198 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7215 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7216 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7227 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7228 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7229 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7231 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7233 */;
import LegacyRawButton from "LegacyRawButton" /* 7313 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7314 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7315 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7316 */;
import _modDef7318 from "module_7318" /* 7318 */;
import GestureObjects from "GestureObjects" /* 7320 */;
import LegacyText from "LegacyText" /* 7330 */;
import _mod7331 from "module_7331" /* 7331 */;
import Directions from "Directions" /* 7337 */;
import createHandler from "createHandler" /* 7338 */;
import createHandler2 from "createHandler" /* 7339 */;
import HoverEffect from "HoverEffect" /* 7340 */;
import PointerType from "PointerType" /* 7341 */;
import initialize_mod from "initialize" /* 7191 */;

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
export const LegacyPressable = _modDef7318;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7331.TouchableHighlight;
export const TouchableNativeFeedback = _mod7331.TouchableNativeFeedback;
export const TouchableOpacity = _mod7331.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7331.TouchableWithoutFeedback;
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
