// Module ID: 10138
// Function ID: 10139
// Name: PictureInPicture
// Dependencies: [32, 19, 17, 10116, 1071, 21, 5396, 1189, 10139, 1503, 7516, 10142, 1662, 5934, 10143, 10144, 7187, 1383, 2]

// Module 10138 (PictureInPicture)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import _mod1662 from "module_1662" /* 1662 */;
import spring_spring from "spring/spring" /* 5934 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7516 */;
import ChannelCallStore from "ChannelCallStore" /* 10116 */;
import useShouldForcePipOrientation from "useShouldForcePipOrientation" /* 10139 */;
import usePipDimensionsDefault from "usePipDimensions" /* 10142 */;
import useIsViewingActivity from "useIsViewingActivity" /* 10143 */;
import useDraggablePip2 from "useDraggablePip" /* 10144 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5396 */;
import native_mod from "native" /* 1189 */;
import size_mod from "module_2" /* 2 */;

let StyleSheet;
let hasOwnProperty;
let native;
let obj2;
let obj3;
let tmp6;
({ StyleSheet, View: hasOwnProperty } = react_native);
const toggleFocus = ChannelCallStore.toggleFocus;
const PictureInPicturePositions = Constants.PictureInPicturePositions;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { pipOuterContainer: obj2, pipInnerContainer: obj3, elevationShadow: native.generateBoxShadowStyle(native.EIGHT_DP_ELEVATION_SHADOW_PARAMS) };
obj2 = { alignItems: "baseline" };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { alignItems: "baseline" };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
native = native_mod;
let closure_9 = createStyles(obj);
let items = [{ code: "(function getSpringAnimationConfig_PictureInPictureTsx1(velocity){return{mass:0.2,damping:7.5,stiffness:100,overshootClamping:true,velocity:velocity};})" }];
[tmp6] = items;
function getSpringAnimationConfig(velocity) {
  return { mass: 0.2, damping: 7.5, stiffness: 100, overshootClamping: true, velocity };
}
getSpringAnimationConfig.__workletHash = 9813770049776;
getSpringAnimationConfig.__initData = tmp6;
let closure_11 = { code: "(function PictureInPictureTsx2(){let[workletInsetsTop,withSpring,workletInsetsBottom,getSpringAnimationConfig]=this.__closure;return{marginTop:workletInsetsTop,marginBottom:withSpring(workletInsetsBottom,getSpringAnimationConfig())};})" };
let TOP_LEFT = PictureInPicturePositions.TOP_LEFT;
const memoResult = react.memo(function PictureInPicture(preferredPosition) {
  let bottom;
  let c0;
  let children;
  let draggableGridItemStyles;
  let height;
  let size2;
  let style;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp18;
  let top;
  let width;
  ({ children, style } = preferredPosition);
  if (preferredPosition.preferredPosition === undefined) {
    const TOP_LEFT = PictureInPicturePositions.TOP_LEFT;
  }
  const channel = preferredPosition.channel;
  let ref;
  const tmp2 = closure_9();
  let obj = useShouldForcePipOrientation;
  const shouldForcePipOrientation = obj.useShouldForcePipOrientation({ channel });
  ({ width, height } = useWindowDimensionsDefault());
  useWindowDimensionsDefault();
  const insets = useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets;
  const obj2 = { channelId: channel.id, forcedOrientation: shouldForcePipOrientation };
  size = usePipDimensionsDefault(obj2);
  [size2, c0] = react.useState({ x: 0, y: 0, width, height, pageX: 0, pageY: 0 });
  ({ bottom, top } = insets);
  _slicedToArray(react.useState({ x: 0, y: 0, width, height, pageX: 0, pageY: 0 }), 2);
  const items = [closure_11, top, , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[2] = spring_spring.withSpring;
  items[3] = bottom;
  items[4] = getSpringAnimationConfig;
  c0 = undefined;
  let c1;
  let c2;
  let c3;
  [tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  const obj3 = react;
  class PictureInPictureTsx2 {
    constructor() {
      obj = { marginTop: closure_0, marginBottom: closure_1(closure_2, closure_3()) };
      return obj;
    }
  }
  const items1 = [tmp11, tmp12, tmp13, tmp14];
  PictureInPictureTsx2.__closure = items1;
  PictureInPictureTsx2.__workletHash = 6562460207250;
  PictureInPictureTsx2.__initData = tmp10;
  const animatedStyle = useAnimatedStyle(PictureInPictureTsx2);
  const obj4 = { channelId: channel.id };
  const tmp3Result = useIsViewingActivity;
  const isViewingActivity = tmp3Result.useIsViewingActivity(obj4);
  const size1 = { width: size.width, height: size.height, containerWidth: size2.width, containerHeight: size2.height, snapToCorners: !isViewingActivity, onPress: tmp18 };
  tmp18 = undefined;
  const useDraggablePip = useDraggablePip2.useDraggablePip;
  useDraggablePip2;
  if (isViewingActivity) {
    tmp18 = toggleFocus;
  }
  const draggablePip = useDraggablePip(size1);
  ({ gesture, draggableGridItemStyles } = draggablePip);
  ref = obj3.useRef(null);
  const items2 = [tmp2.pipOuterContainer, animatedStyle, style];
  const View = tmp6(1662).View;
  const GestureDetector = tmp3(7187).GestureDetector;
  const items3 = [draggableGridItemStyles, ];
  const View2 = tmp6(1662).View;
  let elevationShadow;
  const tmp3Result4 = PlatformUtils;
  if (tmp3Result4.isIOS()) {
    elevationShadow = tmp2.elevationShadow;
  }
  items3[1] = elevationShadow;
  return <View style={items2} pointerEvents="box-none">{null}</View>;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/video_calls/native/components/PictureInPicture.tsx");

export default memoResult;
export const DEFAULT_PIP_POSITION = TOP_LEFT;
