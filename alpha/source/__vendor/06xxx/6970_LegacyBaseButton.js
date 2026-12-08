// Module ID: 6970
// Function ID: 6971
// Name: LegacyBaseButton
// Dependencies: [6971, 6978, 7093, 7095, 7096, 7098, 7110, 7111, 7117, 7094, 7011, 7009, 6995, 7100, 7008, 7013, 7007, 7118, 7119, 6996, 7120, 7121, 6975]

// Module 6970 (LegacyBaseButton)
import State from "State" /* 6975 */;
import BaseButton from "BaseButton" /* 6978 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 6995 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 6996 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7007 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7008 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7009 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7011 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7013 */;
import LegacyRawButton from "LegacyRawButton" /* 7093 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7094 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7095 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7096 */;
import _modDef7098 from "module_7098" /* 7098 */;
import GestureObjects from "GestureObjects" /* 7100 */;
import LegacyText from "LegacyText" /* 7110 */;
import _mod7111 from "module_7111" /* 7111 */;
import Directions from "Directions" /* 7117 */;
import createHandler from "createHandler" /* 7118 */;
import createHandler2 from "createHandler" /* 7119 */;
import HoverEffect from "HoverEffect" /* 7120 */;
import PointerType from "PointerType" /* 7121 */;
import initialize_mod from "initialize" /* 6971 */;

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
export const LegacyPressable = _modDef7098;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7111.TouchableHighlight;
export const TouchableNativeFeedback = _mod7111.TouchableNativeFeedback;
export const TouchableOpacity = _mod7111.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7111.TouchableWithoutFeedback;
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
