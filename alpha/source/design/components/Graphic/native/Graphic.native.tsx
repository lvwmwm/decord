// Module ID: 11008
// Function ID: 11009
// Name: Graphic
// Dependencies: [19, 17, 21, 5398, 6121, 5431, 5529, 2]
// Exports: Graphic

// Module 11008 (Graphic)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import GraphicTypes from "GraphicTypes" /* 5529 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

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
function IllustrationGraphic(size) {
  let fit;
  let illustration;
  let tmp4Result;
  ({ illustration, fit } = size);
  if (fit === undefined) {
    fit = "pad";
  }
  let DEFAULT_ILLOCON_GRAPHIC_SIZE = size.size;
  if (DEFAULT_ILLOCON_GRAPHIC_SIZE === undefined) {
    DEFAULT_ILLOCON_GRAPHIC_SIZE = native.DEFAULT_ILLOCON_GRAPHIC_SIZE;
  }
  const tmp3 = closure_7();
  const obj = native;
  if (obj.isIlloconComponent(illustration)) {
    const obj2 = { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null };
    tmp4Result = tmp4(tmp5, obj2);
  } else {
    let str = "contain";
    const obj4 = { style: tmp3.image, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null };
    if ("crop" === fit) {
      str = "cover";
    }
    size = { accessible: false, width: "100%", height: "100%", resizeMode: str };
    tmp4Result = tmp4(tmp5, obj4);
  }
  return tmp4Result;
}
const View = react_native.View;
const jsx = Fragment.jsx;
const ASPECT_RATIO_MAP = { "21/9": 2.3333333333333335, "16/9": 1.7777777777777777, "6/4": 1.5, "2/1": 2, "1/1": 1 };
let closure_7 = createStyles.createStyles({ container: { width: "100%", justifyContent: "center", alignItems: "center", overflow: "hidden" }, image: { width: "100%", height: "100%" } });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/Graphic/native/Graphic.native.tsx");

export { ASPECT_RATIO_MAP };
export function Graphic(aspectRatio) {
  let obj;
  let str = aspectRatio.aspectRatio;
  const style = aspectRatio.style;
  let merged = Object.assign(aspectRatio, Object.assign({ aspectRatio: 0, style: 0 }));
  const items = [merged];
  let graphicOwnAspectRatio;
  const tmp2 = closure_7();
  const memo = react.useMemo(() => {
    let tmp4;
    const obj = native;
    if (obj.isImage(merged)) {
      merged = Object.assign(tmp3);
      tmp4 = <ImageGraphic />;
    } else {
      const tmpResult = GraphicTypes;
      if (tmpResult.isRive(merged)) {
        const merged1 = Object.assign(tmp3);
        tmp4 = <RiveGraphic />;
      } else {
        const tmpResult3 = native;
        if (tmpResult3.isAnimatedAsset(merged)) {
          const merged2 = Object.assign(tmp3);
          tmp4 = <AnimatedAssetGraphic />;
        } else {
          tmp4 = null;
          const tmpResult4 = native;
          if (tmpResult4.isIllustration(merged)) {
            const merged3 = Object.assign(tmp3);
            tmp4 = <IllustrationGraphic />;
          }
        }
      }
    }
    return tmp4;
  }, items);
  if (null == str) {
    obj = merged(5431);
    graphicOwnAspectRatio = obj.getGraphicOwnAspectRatio(merged);
  }
  if (graphicOwnAspectRatio == null) {
    const tmp7 = obj;
    if (str == null) {
      str = "16/9";
    }
    graphicOwnAspectRatio = tmp7[str];
  }
  const items1 = [tmp2.container, { aspectRatio: graphicOwnAspectRatio }, style];
  return <View style={items1}>{memo}</View>;
}
