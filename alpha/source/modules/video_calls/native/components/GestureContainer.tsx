// Module ID: 14937
// Function ID: 14938
// Name: GestureContainer
// Dependencies: [19, 17, 10121, 10128, 21, 5398, 575, 1503, 1662, 5973, 7189, 1715, 5951, 1189, 2]
// Exports: default

// Module 14937 (GestureContainer)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import timing_timing from "timing/timing" /* 5951 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7189 */;
import ChannelCallStore from "ChannelCallStore" /* 10121 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 10128 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
const useChannelCallStore = ChannelCallStore.useChannelCallStore;
({ PAN_GESTURE_FAIL_OFFSET_Y: hasOwnProperty, SWIPE_TO_CHAT_ACTIVE_OFFSET: metroRequire } = Constants);
const jsx = Fragment.jsx;
let obj = { background: obj2 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BLACK };
let closure_8 = createStyles.createStyles(obj);
let closure_9 = { code: "(function GestureContainerTsx1({translationY:translationY}){let[THRESHOLD_TRANSLATE,position]=this.__closure;const boundedGestureY=Math.max(Math.min(translationY,THRESHOLD_TRANSLATE),0)/THRESHOLD_TRANSLATE;const easeOutCubic=1-Math.pow(1-boundedGestureY,3);position.set(easeOutCubic);})" };
let closure_10 = { code: "(function GestureContainerTsx2({velocityY:velocityY}){let[position,THRESHOLD_VELOCITY,scheduleOnRN,workletModalActionCreatorsPop,withTiming,DECELERATED_EASING]=this.__closure;if(position.get()===1||velocityY>THRESHOLD_VELOCITY){scheduleOnRN(workletModalActionCreatorsPop);}else{position.set(withTiming(0,{duration:300,easing:DECELERATED_EASING}));}})" };
let closure_11 = { code: "(function GestureContainerTsx3(){let[interpolate,position,height]=this.__closure;return{flex:1,transform:[{translateY:interpolate(position.get(),[0,1],[0,height*0.06])},{scale:interpolate(position.get(),[0,1],[1,0.9])}]};})" };
let result = size.fileFinishedImporting("modules/video_calls/native/components/GestureContainer.tsx");

export default function GestureContainer(children) {
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp7;
  let tmp8;
  let tmp9;
  children = children.children;
  const tmp = closure_8();
  const tmp2 = useChannelCallStore((isGestureEnabled) => isGestureEnabled.isGestureEnabled);
  const height = useWindowDimensionsDefault().height;
  let obj = _mod1662;
  const sharedValue = obj.useSharedValue(0);
  const pop = ModalActionCreatorsDefault.pop;
  const Gesture = LegacyBaseButton.Gesture;
  let items = [closure_9, 200, sharedValue];
  let c0;
  let c1;
  [tmp7, tmp8, tmp9] = items;
  const PanResult = Gesture.Pan();
  const enabledResult = PanResult.enabled(tmp2);
  class GestureContainerTsx1 {
    constructor(translationY) {
      const result = _undefined.set(1 - Math.pow(1 - Math.max(Math.min(translationY.translationY, c0), 0) / c0, 3));
    }
  }
  let items1 = [tmp8, tmp9];
  GestureContainerTsx1.__closure = items1;
  GestureContainerTsx1.__workletHash = 12996346617978;
  GestureContainerTsx1.__initData = tmp7;
  const items2 = [closure_10, sharedValue, 500, , , , ];
  const onEnd = enabledResult.onUpdate(GestureContainerTsx1).onEnd;
  enabledResult.onUpdate(GestureContainerTsx1);
  items2[3] = _mod1715.scheduleOnRN;
  items2[4] = pop;
  items2[5] = timing_timing.withTiming;
  items2[6] = native.DECELERATED_EASING;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items2;
  class GestureContainerTsx2 {
    constructor(velocityY) {
      velocityY = velocityY.velocityY;
      const obj = _undefined;
      if (1 !== _undefined.get()) {
        if (velocityY <= c1) {
          const obj2 = { duration: 300, easing };
          const result = obj.set(_undefined3(0, obj2));
        }
      }
      _undefined2(c3);
    }
  }
  const items3 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  GestureContainerTsx2.__closure = items3;
  GestureContainerTsx2.__workletHash = 4443877093494;
  GestureContainerTsx2.__initData = tmp11;
  const items4 = [-hasOwnProperty, hasOwnProperty];
  const items5 = [-metroRequire, metroRequire];
  const onEndResult = onEnd(GestureContainerTsx2);
  const activeOffsetYResult = onEndResult.activeOffsetY(items4);
  const items6 = [closure_11, , , ];
  const failOffsetXResult = activeOffsetYResult.failOffsetX(items5);
  const useAnimatedStyle = tmp5(1662).useAnimatedStyle;
  _mod1662;
  items6[1] = _mod1662.interpolate;
  items6[2] = sharedValue;
  items6[3] = height;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp20, tmp21, tmp22, tmp23] = items6;
  class GestureContainerTsx3 {
    constructor() {
      let items;
      let items1;
      const obj = { flex: 1, transform: items1 };
      const obj2 = { translateY: _undefined(_undefined2.get(), [0, 1], items) };
      items = [0, 0.06 * c2];
      items1 = [obj2, { scale: _undefined(_undefined2.get(), [0, 1], [1, 0.9]) }];
      ({ scale: _undefined(_undefined2.get(), [0, 1], [1, 0.9]) });
      return obj;
    }
  }
  const items7 = [tmp21, tmp22, tmp23];
  GestureContainerTsx3.__closure = items7;
  GestureContainerTsx3.__workletHash = 9579755515869;
  GestureContainerTsx3.__initData = tmp20;
  const animatedStyle = useAnimatedStyle(GestureContainerTsx3);
  const obj3 = { gesture: failOffsetXResult, children: null };
  const GestureDetector = tmp5(7189).GestureDetector;
  return <View style={tmp.background}>{null}</View>;
};
