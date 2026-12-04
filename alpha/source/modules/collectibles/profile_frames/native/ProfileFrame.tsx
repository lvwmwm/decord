// Module ID: 8804
// Function ID: 8805
// Name: ProfileFrame
// Dependencies: [19, 17, 8805, 8814, 21, 5218, 8815, 5930, 8803, 8816, 2]
// Exports: default

// Module 8804 (ProfileFrame)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import FramePreviewOverrideStore from "FramePreviewOverrideStore" /* 8805 */;
import FramePreviewOverrideFrameDefault from "FramePreviewOverrideFrame" /* 8816 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ProfileFrameConstants from "ProfileFrameConstants" /* 8814 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

let StyleSheet;
let closure_4;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
function ProfileFrameLayer(layer) {
  let containerHeight;
  let containerWidth;
  let width;
  layer = layer.layer;
  const overflowTop = layer.overflowTop;
  const overflowBottom = layer.overflowBottom;
  const overflowHorizontal = layer.overflowHorizontal;
  ({ containerWidth, containerHeight } = layer);
  const skuId = layer.skuId;
  const tmp = closure_9();
  const sum = containerWidth + 2 * overflowHorizontal;
  let c4 = sum;
  const tmp5 = overflowTop(overflowBottom[6])({ skuId, layer, width: sum });
  const assetUrl = tmp5.assetUrl;
  const imageHeight = tmp5.imageHeight;
  const items = [, , , , , ];
  ({ anchor: arr[0], type: arr[1], order: arr[2] } = layer);
  items[3] = overflowTop;
  items[4] = overflowBottom;
  items[5] = overflowHorizontal;
  const memo = overflowHorizontal.useMemo(() => {
    let str2;
    let tmp12;
    let tmp14;
    const rect = { left: -overflowHorizontal, right: -overflowHorizontal, zIndex: metroImportDefault[layer.order] };
    const type = layer.type;
    if ("staple" === type) {
      const obj = { top: tmp12, bottom: tmp14 };
      const merged = Object.assign(rect);
      tmp12 = undefined;
      if ("top" === layer.anchor) {
        tmp12 = -overflowTop;
      }
      tmp14 = undefined;
      if ("bottom" === layer.anchor) {
        tmp14 = -overflowBottom;
      }
      return obj;
    } else if ("rail" === type) {
      const obj2 = { justifyContent: str2 };
      const merged1 = Object.assign(rect);
      str2 = "center";
      if ("center" !== layer.anchor) {
        let str3 = "flex-end";
        if ("top" === layer.anchor) {
          str3 = "flex-start";
        }
        str2 = str3;
      }
      return obj2;
    } else {
      const obj3 = { left: -tmp };
      const merged2 = Object.assign(rect);
      return obj3;
    }
  }, items);
  let tmp7 = true === layer.responsive;
  if (tmp7) {
    tmp7 = "rail" === layer.type;
  }
  if (tmp7) {
    tmp7 = null != containerHeight;
  }
  if (tmp7) {
    tmp7 = containerWidth / containerHeight >= imageHeight;
  }
  if (0 !== imageHeight) {
    if (null != assetUrl) {
      if (!tmp7) {
        let str2 = "border";
        if ("border" === layer.type) {
          if (null != containerHeight) {
            if (0 !== containerHeight) {
              let tmp12 = globalThis;
              const _Math = Math;
              let tmp14 = c4;
              const items1 = [tmp.layer, memo];
              const _Array = Array;
              let obj3 = { length: Math.ceil(containerHeight / imageHeight) };
              return <c4 style={items1}>{Array.from(obj3, (arg0, arg1) => {
                const obj = { uri: assetUrl };
                return jsx(FastImageDefault, { source: obj, resizeMode: "cover", width, height: imageHeight }, arg1);
              })}</c4>;
            }
          }
          return null;
        } else {
          const items2 = [tmp.layer, memo];
          size = { source: obj4, resizeMode: "cover", width: sum, height: imageHeight };
          return <c4 style={items2}>{null}</c4>;
        }
      }
    }
  }
  return null;
}
function LiveProfileFrame(frame) {
  let c6;
  let c7;
  let c8;
  let containerHeight;
  let overflowBottom;
  let overflowHorizontal;
  let overflowTop;
  let profileThemeType;
  frame = frame.frame;
  const containerWidth = frame.containerWidth;
  ({ containerHeight: dependencyMap, profileThemeType } = frame);
  const frameOrder = frame.frameOrder;
  const filterLayer = frame.filterLayer;
  c6 = undefined;
  c7 = undefined;
  jsx = undefined;
  const items = [frame.layers, frameOrder, profileThemeType, filterLayer];
  const tmp = closure_9();
  const memo = profileThemeType.useMemo(() => {
    const layers = frame.layers;
    return layers.filter((order) => {
      let result = null == frameOrder || tmp === order.order;
      if (result) {
        const obj = frame(dependencyMap[6]);
        result = obj.isProfileFrameLayerShown(order, profileThemeType, filterLayer);
      }
      return result;
    });
  }, items);
  if (0 !== memo.length) {
    if (0 !== containerWidth) {
      ({ overflowTop: c6, overflowBottom: c7, overflowHorizontal: c8 } = containerWidth(8803)(frame, containerWidth));
      const tmp4 = containerWidth(8803)(frame, containerWidth);
      return <frameOrder style={tmp.container}>{memo.map((layer) => <ProfileFrameLayer key={arg0.id} skuId={frame.skuId} layer={arg0} overflowTop={c6} overflowBottom={c7} overflowHorizontal={c8} containerWidth={containerWidth} containerHeight={dependencyMap} />)}</frameOrder>;
    }
  }
  return null;
}
({ View: closure_4, StyleSheet } = react_native);
let closure_5 = FramePreviewOverrideStore.useFramePreviewOverrideStore;
({ PROFILE_FRAME_RESPONSIVE_RAIL_MIN_ASPECT_RATIO: metroRequire, PROFILE_FRAME_Z_INDEX: metroImportDefault } = ProfileFrameConstants);
let jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { container: obj2, layer: obj3 };
obj2 = { pointerEvents: "none" };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { alignItems: "center", overflow: "hidden" };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
let closure_9 = createStyles(obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/profile_frames/native/ProfileFrame.tsx");

export default function ProfileFrame(arg0) {
  let tmp7;
  const tmp = closure_5((override) => override.override);
  if (null != tmp) {
    FramePreviewOverrideFrameDefault;
    const merged = Object.assign(arg0);
    tmp7 = <tmp11 override={tmp} />;
  } else {
    const merged1 = Object.assign(arg0);
    tmp7 = <LiveProfileFrame />;
  }
  return tmp7;
};
