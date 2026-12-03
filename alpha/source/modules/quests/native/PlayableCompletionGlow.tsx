// Module ID: 19820
// Function ID: 19821
// Name: PlayableCompletionGlow
// Dependencies: [32, 19, 17, 5155, 21, 5154, 1380, 5866, 19821, 19822, 504, 2027, 2]
// Exports: default

// Module 19820 (PlayableCompletionGlow)
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import react_nativeDefault from "react-native" /* 2027 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _modDef19821 from "module_19821" /* 19821 */;
import usePlayableRewardProgressDefault from "usePlayableRewardProgress" /* 19822 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let obj2;
function PlayableEdgeGlow(onFinished) {
  onFinished = onFinished.onFinished;
  const tmp = closure_9();
  let closure_1 = react.useRef(null);
  const effect = react.useEffect(() => () => {
    if (null != ref.current) {
      const _clearTimeout = clearTimeout;
      clearTimeout(tmp.current);
    }
  }, []);
  const items = [onFinished];
  const callback = react.useCallback(() => {
    if (null == ref.current) {
      const _setTimeout = setTimeout;
      tmp.current = setTimeout(onFinished, 2013);
    }
  }, items);
  const obj2 = PlatformUtils;
  const obj3 = PlatformUtils;
  const obj5 = { uri: _modDef19821 };
  FastImageDefault;
  return <View style={tmp.glow} pointerEvents="none" needsOffscreenAlphaCompositing={obj2.isAndroid()} renderToHardwareTextureAndroid={obj3.isAndroid()}>{null}</View>;
}
const StyleSheet = react_native.StyleSheet;
const View = react_native.View;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { glow: obj2 };
obj2 = { zIndex: 1 };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_9 = createStyles(obj);
const result = size.fileFinishedImporting("modules/quests/native/PlayableCompletionGlow.tsx");

export default function PlayableCompletionGlow(playable) {
  let closure_0;
  let closure_1;
  let first1;
  let useReducedMotion;
  playable = playable.playable;
  _require = undefined;
  importDefault = undefined;
  let tmp = dependencyMap;
  const isClaimed = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds).isClaimed || tmp3 <= 0;
  let obj = react;
  const tmp2 = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds);
  const first = _slicedToArray(react.useState(isClaimed), 1)[0];
  [first1, _require] = react.useState(false);
  const items = [AccessibilityStore];
  const obj2 = require("get initialized");
  const stateFromStores = obj2.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp9 = !first;
  const callback = react.useCallback(() => closure_0(true), []);
  if (!first) {
    tmp9 = !stateFromStores;
  }
  importDefault = tmp9;
  const items1 = [tmp9];
  const effect = obj.useEffect(() => {
    const tmp = closure_1;
    if (tmp) {
      const obj = { uri: _modDef19821 };
      const preload = react_nativeDefault.preload;
      react_nativeDefault;
      preload(obj);
    }
  }, items1);
  let tmp11 = null;
  if (!first) {
    tmp11 = null;
    if (isClaimed) {
      tmp11 = null;
      if (!stateFromStores) {
        tmp11 = null;
        if (!first1) {
          tmp11 = <PlayableEdgeGlow onFinished={callback} />;
        }
      }
    }
  }
  return tmp11;
};
