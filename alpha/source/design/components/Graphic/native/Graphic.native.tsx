// Module ID: 10792
// Function ID: 10793
// Name: Graphic
// Dependencies: [19, 17, 21, 5238, 5955, 5298, 5400, 10793, 2]
// Exports: Graphic

// Module 10792 (Graphic)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5298 */;
import GraphicTypes from "GraphicTypes" /* 5400 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

function ImageGraphic(src) {
  src = src.src;
  return jsx(FastImageDefault, { source: src, style: closure_7().image, resizeMode: "contain", accessibilityElementsHidden: true });
}
function RiveGraphic(riveProps) {
  riveProps = riveProps.riveProps;
  const rive = riveProps.rive;
  if (riveProps === undefined) {
    riveProps = {};
  }
  const tmp = closure_7();
  const merged = Object.assign(riveProps);
  return <View style={tmp.image}>{null}</View>;
}
function AnimatedAssetGraphic(fit) {
  let anchor;
  let loop;
  let padColor;
  let str = fit.fit;
  const animation = fit.animation;
  if (str === undefined) {
    str = "pad";
  }
  ({ anchor, padColor, loop } = fit);
  return <View style={closure_7().image}><animation width="100%" height="100%" fit={str} anchor={anchor} padColor={padColor} loop={loop} aria-hidden /></View>;
}
const View = react_native.View;
const jsx = Fragment.jsx;
const ASPECT_RATIO_MAP = { "21/9": 2.3333333333333335, "16/9": 1.7777777777777777, "6/4": 1.5, "2/1": 2, "1/1": 1 };
let closure_7 = createStyles.createStyles({ container: { width: "100%", justifyContent: "center", alignItems: "center", overflow: "hidden" }, image: { width: "100%", height: "100%" } });
const result = size.fileFinishedImporting("design/components/Graphic/native/Graphic.native.tsx");

export { ASPECT_RATIO_MAP };
export function Graphic(aspectRatio) {
  let obj;
  let str = aspectRatio.aspectRatio;
  const style = aspectRatio.style;
  let merged = Object.assign(aspectRatio, Object.assign({ aspectRatio: 0, style: 0 }));
  [][0] = merged;
  const tmp2 = closure_7();
  if (null == str) {
    let animatedAssetAspectRatio;
    let tmp4 = merged;
    obj = merged(5298);
    if (obj.isAnimatedAsset(merged)) {
      const tmp4Result = tmp4(10793);
      animatedAssetAspectRatio = tmp4Result.getAnimatedAssetAspectRatio(merged.animation);
    }
    const items = [tmp2.container, , ];
    const obj3 = { aspectRatio: animatedAssetAspectRatio };
    items[1] = obj3;
    items[2] = style;
    return <View style={items}>{tmp3}</View>;
  }
  const tmp6 = obj;
  if (str == null) {
    str = "16/9";
  }
  animatedAssetAspectRatio = tmp6[str];
}
