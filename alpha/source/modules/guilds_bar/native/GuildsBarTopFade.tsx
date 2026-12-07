// Module ID: 18583
// Function ID: 18584
// Name: GuildsBarTopFade
// Dependencies: [19, 21, 575, 5186, 5699, 5356, 1089, 1658, 5735, 11881, 2]
// Exports: default

// Module 18583 (GuildsBarTopFade)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import useAppFrameDefault from "useAppFrame" /* 11881 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

function TopFade(scrollPosition) {
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp9;
  let gradientValue;
  scrollPosition = scrollPosition.scrollPosition;
  let tmp = closure_8();
  let tmp3 = dependencyMap;
  let obj = gradientValue(5699);
  const token = obj.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj2 = gradientValue(5356);
  gradientValue = obj2.useGradientValue(gradientValue(5356).GradientPercentage.START);
  if (gradientValue == null) {
    gradientValue = token;
  }
  let items = [gradientValue];
  const memo = react.useMemo(() => {
    const obj = utils_ColorUtils;
    let str = obj.hex2rgb(gradientValue, 1);
    const tmp3 = gradientValue;
    if (str == null) {
      str = "transparent";
    }
    const items = [str, ];
    const tmpResult = utils_ColorUtils;
    let str2 = tmpResult.hex2rgb(tmp3, 0);
    if (str2 == null) {
      str2 = "transparent";
    }
    items[1] = str2;
    return items;
  }, items);
  const items1 = [closure_9, , , , ];
  const useAnimatedStyle = tmp2(1658).useAnimatedStyle;
  gradientValue(1658);
  items1[1] = gradientValue(1658).interpolate;
  items1[2] = scrollPosition;
  items1[3] = PX_4;
  items1[4] = gradientValue(1658).Extrapolation;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  class GuildsBarTopFadeTsx1 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], _undefined3.CLAMP) };
      items = [0, c2];
      return obj;
    }
  }
  const items2 = [tmp10, tmp11, tmp12, tmp13];
  GuildsBarTopFadeTsx1.__closure = items2;
  GuildsBarTopFadeTsx1.__workletHash = 7925936247861;
  GuildsBarTopFadeTsx1.__initData = tmp9;
  const animatedStyle = useAnimatedStyle(GuildsBarTopFadeTsx1);
  const items3 = [tmp.container, animatedStyle];
  const View = tmp4(1658).View;
  return <View pointerEvents="none" style={items3}>{null}</View>;
}
const jsx = Fragment.jsx;
const PX_4 = nativeDefault.space.PX_4;
const start = { x: 0, y: 0 };
const end = { x: 0, y: 1 };
let obj = { container: { position: "absolute", top: 0, left: 0, right: 0, height: PX_4 }, gradient: { flex: 1 } };
let closure_8 = createStyles.createStyles(obj);
let closure_9 = { code: "(function GuildsBarTopFadeTsx1(){let[interpolate,scrollPosition,FADE_HEIGHT,Extrapolation]=this.__closure;return{opacity:interpolate(scrollPosition.get(),[0,FADE_HEIGHT],[0,1],Extrapolation.CLAMP)};})" };
const result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBarTopFade.tsx");

export default function GuildsBarTopFade(scrollPosition) {
  scrollPosition = scrollPosition.scrollPosition;
  let tmp = null;
  if (useAppFrameDefault().topGap > 0) {
    tmp = <TopFade scrollPosition={scrollPosition} />;
  }
  return tmp;
};
