// Module ID: 5857
// Function ID: 5858
// Name: spring/spring
// Dependencies: [5858, 1661, 5859, 2]
// Exports: withSpring

// Module 5857 (spring/spring)
import _mod1661 from "module_1661" /* 1661 */;
import ReanimatedConstants from "ReanimatedConstants" /* 5858 */;
import reanimated_AccessibilityPreferencesSharedValue from "reanimated/AccessibilityPreferencesSharedValue" /* 5859 */;
import size from "module_2" /* 2 */;

let tmp2;
let tmp3;
let tmp4;
let tmp5;
let tmp6;
const CONFIG_NEVER_ANIMATE = ReanimatedConstants.CONFIG_NEVER_ANIMATE;
const items = [{ code: "(function withSpring_springTsx1(toValue,config,shouldAnimate='respect-motion-settings',callback){let[accessibilityPreferencesSharedValue,CONFIG_NEVER_ANIMATE,REDUCE_MOTION_NEVER,REAwithSpring]=this.__closure;const reducedMotionEnabled=accessibilityPreferencesSharedValue.get().reduceMotion;const animate=shouldAnimate==='animate-always'||shouldAnimate==='respect-motion-settings'&&!reducedMotionEnabled;const configForRea=!animate?CONFIG_NEVER_ANIMATE:shouldAnimate==='animate-always'?{...(config!==null&&config!==void 0?config:{}),reduceMotion:REDUCE_MOTION_NEVER}:config;return REAwithSpring(toValue,configForRea,callback);})" }, , , , ];
const Never = _mod1661.ReduceMotion.Never;
items[1] = reanimated_AccessibilityPreferencesSharedValue.accessibilityPreferencesSharedValue;
items[2] = CONFIG_NEVER_ANIMATE;
items[3] = Never;
items[4] = _mod1661.withSpring;
let c0;
let c1;
let c2;
let c3;
[tmp2, tmp3, tmp4, tmp5, tmp6] = items;
function withSpring(channelDockHeight, Reanimated3DefaultSpringConfig, arg2, BalanceCounterTsx1) {
  let tmp3;
  let str = arg2;
  if (arg2 === undefined) {
    str = "respect-motion-settings";
  }
  if ("animate-always" === str) {
    let tmp5 = Reanimated3DefaultSpringConfig;
    if ("animate-always" === str) {
      let obj = Reanimated3DefaultSpringConfig;
      if (Reanimated3DefaultSpringConfig == null) {
        obj = {};
      }
      const obj2 = { reduceMotion };
      const merged = Object.assign(obj);
      tmp5 = obj2;
    }
    tmp3 = tmp5;
  } else {
    tmp3 = c1;
  }
  return _undefined(channelDockHeight, tmp3, BalanceCounterTsx1);
}
const items1 = [tmp3, tmp4, tmp5, tmp6];
withSpring.__closure = items1;
withSpring.__workletHash = 16491982985593;
withSpring.__initData = tmp2;
const result = size.fileFinishedImporting("design/animation/reanimated/spring/spring.tsx");

export { withSpring };
