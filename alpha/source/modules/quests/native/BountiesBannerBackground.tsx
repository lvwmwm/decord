// Module ID: 17608
// Function ID: 17609
// Name: BountiesBannerBackground
// Dependencies: [19, 17, 5397, 21, 504, 9140, 10042, 5950, 2]

// Module 17608 (BountiesBannerBackground)
import get_initialized from "get initialized" /* 504 */;
import LinearGradientDefault from "LinearGradient" /* 5950 */;
import common_Video from "common/Video" /* 9140 */;
import AssetUtils from "AssetUtils" /* 10042 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let metroImportDefault;
let metroRequire;
({ StyleSheet: c3, View: closure_4 } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const locations = [0, 0.6];
const colors = ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.9)"];
const memoResult = react.memo(function BountiesBannerBackground(uri) {
  let children;
  let isInView;
  let items1;
  let result;
  let style;
  let useReducedMotion;
  uri = uri.uri;
  ({ children, style, isInView } = uri);
  const items = [AccessibilityStore];
  const obj = get_initialized;
  let stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { style, children: items1 };
  const obj3 = { source: { uri }, poster: result, posterResizeMode: "cover", style: absoluteFillObject.absoluteFillObject, resizeMode: "cover", muted: true, disableFocus: true, preventsDisplaySleepDuringVideoPlayback: false, paused: stateFromStores, importantForAccessibility: "no-hide-descendants" };
  const VideoComponent = common_Video.VideoComponent;
  const obj4 = AssetUtils;
  result = obj4.convertVideoToFirstFrameImageWithMediaProxy(uri);
  const tmp3 = metroImportDefault;
  const tmp4 = React3;
  const tmp7 = absoluteFillObject;
  if (!stateFromStores) {
    stateFromStores = !isInView;
  }
  items1 = [metroRequire(VideoComponent, obj3), , ];
  const obj5 = { colors, locations, style: tmp7.absoluteFillObject };
  items1[1] = metroRequire(LinearGradientDefault, obj5);
  items1[2] = children;
  return tmp3(tmp4, obj2);
});
let result = size.fileFinishedImporting("modules/quests/native/BountiesBannerBackground.tsx");

export default memoResult;
