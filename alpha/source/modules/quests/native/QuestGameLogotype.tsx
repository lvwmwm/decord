// Module ID: 17607
// Function ID: 17608
// Name: QuestGameLogotype
// Dependencies: [32, 19, 17, 21, 5844, 5299, 575, 7694, 1661, 5838, 8176, 6023, 2]

// Module 17607 (QuestGameLogotype)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import springPresets from "springPresets" /* 5844 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj3;
({ View: hasOwnProperty, Image: metroRequire } = react_native);
const jsx = Fragment.jsx;
let obj = { overshootClamping: true };
const merged = Object.assign(springPresets.springSlow);
let obj2 = { logo: obj3 };
obj3 = { marginBottom: nativeDefault.space.PX_4 };
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = { code: "(function QuestGameLogotypeTsx1(){let[withSpring,logoDimensionStyles,SPRING_CONFIG]=this.__closure;return{opacity:withSpring(logoDimensionStyles==null?0:1,SPRING_CONFIG,'animate-always')};})" };
const memoResult = react.memo(function QuestGameLogotype(assetUrl) {
  let items7;
  let items8;
  let obj6;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp16Result;
  assetUrl = assetUrl.assetUrl;
  let num = assetUrl.width;
  if (num === undefined) {
    num = 120;
  }
  const height = assetUrl.height;
  const maxWidth = assetUrl.maxWidth;
  const maxHeight = assetUrl.maxHeight;
  const onError = assetUrl.onError;
  const style = assetUrl.style;
  let tmp = closure_9();
  obj = assetUrl(height[7]);
  const items = [assetUrl];
  const tmp4 = maxWidth(obj.useRecyclingState(null, items), 2);
  const first = tmp4[0];
  const tmp6 = tmp4[1];
  size = tmp6;
  const items1 = [first, num, height, maxWidth, maxHeight];
  const memo = maxHeight.useMemo(() => {
    size = first;
    if (null != first) {
      let size2;
      const result = size.width / size.height;
      if (null != height) {
        const size1 = { height, width: height * result };
        size2 = size1;
      } else {
        size2 = { height: num / result, width: num };
      }
      if (null != maxWidth) {
        const _Math = Math;
        size2.width = Math.min(tmp4, size2.width);
        size2.height = size2.width / result;
      }
      if (null != maxHeight) {
        const _Math2 = Math;
        size2.height = Math.min(tmp6, size2.height);
        size2.width = size2.height * result;
      }
      return size2;
    }
  }, items1);
  const items2 = [assetUrl, tmp6];
  const effect = maxHeight.useEffect(() => {
    let c0 = false;
    size = size.getSize(c0, (width, height) => {
      const tmp = !c0 && width > 0 && height > 0;
      if (tmp) {
        size = { width, height };
        closure_6(size, true);
      }
    });
    return () => {
      c0 = true;
    };
  }, items2);
  const items3 = [closure_10, , , ];
  const useAnimatedStyle = assetUrl(height[8]).useAnimatedStyle;
  assetUrl(height[8]);
  items3[1] = assetUrl(height[9]).withSpring;
  items3[2] = memo;
  items3[3] = obj;
  let c0;
  let c1;
  let c2;
  [tmp10, tmp11, tmp12, tmp13] = items3;
  const obj2 = maxHeight;
  class QuestGameLogotypeTsx1 {
    constructor() {
      num = 1;
      const tmp = c0;
      if (null == c1) {
        num = 0;
      }
      obj = { opacity: tmp(num, c2, "animate-always") };
      return obj;
    }
  }
  const items4 = [tmp11, tmp12, tmp13];
  QuestGameLogotypeTsx1.__closure = items4;
  QuestGameLogotypeTsx1.__workletHash = 2309549072991;
  QuestGameLogotypeTsx1.__initData = tmp10;
  const items5 = [assetUrl];
  const animatedStyle = useAnimatedStyle(QuestGameLogotypeTsx1);
  const memo1 = obj2.useMemo(() => assetUrl.endsWith(".svg"), items5);
  const items6 = [animatedStyle, style];
  const View = num(tmp3[8]).View;
  const tmp17 = num;
  if (memo1) {
    const obj4 = { style: items7, children: null };
    items7 = [memo, tmp.logo];
    size = { height: "100%", width: "100%", uri: assetUrl, onError };
    tmp16Result = tmp16(first, obj4);
  } else {
    const obj5 = { source: obj6, style: items8, onError };
    items8 = [memo, tmp.logo];
    obj6 = { uri: assetUrl };
    tmp16Result = tmp16(tmp17(tmp3[11]), obj5);
  }
  return <View style={items6}>{tmp16Result}</View>;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestGameLogotype.tsx");

export default memoResult;
