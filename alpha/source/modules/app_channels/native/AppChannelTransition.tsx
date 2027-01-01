// Module ID: 12325
// Function ID: 12326
// Name: AppChannelTransition
// Dependencies: [19, 5579, 5250, 1071, 5580, 21, 6904, 504, 12326, 1662, 7610, 1503, 1637, 12327, 12314, 1715, 575, 2]
// Exports: AppChannelTransitionProvider, clearAllAppChannelTransitionOrigins, computeAppChannelZoomStart, getAppChannelTransitionOriginEntry, measureAppChannelTransitionOrigin, registerAppChannelPipRect, unregisterAppChannelPipRect, useAppChannelZoomTransitionStyles, useIsGuildAppZoomChannel

// Module 12325 (AppChannelTransition)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import _mod1662 from "module_1662" /* 1662 */;
import useChannelRoleSubscriptionStatusDefault from "useChannelRoleSubscriptionStatus" /* 6904 */;
import conjureAppPictureInPictureLayout from "conjureAppPictureInPictureLayout" /* 12326 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7610 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, set;

let ReanimatedHelperTypes;
let metroImportAll;
let metroImportDefault;
let tmp10;
let tmp11;
let tmp12;
let tmp13;
let tmp14;
let tmp15;
let tmp16;
let tmp17;
let tmp18;
let tmp6;
let tmp7;
let tmp8;
let tmp9;
function notifyOriginListeners(id, arg1) {
  const value = map1.get(id);
  if (null != value) {
    for (const item10010 of value) {
      let item10010Result = item10010(arg1);
      continue;
    }
  }
}
function setAppChannelTransitionOrigin(id, size, pip) {
  let str = pip;
  if (pip === undefined) {
    str = "element";
  }
  let isFiniteResult = null != size;
  if (isFiniteResult) {
    const _Number = Number;
    isFiniteResult = Number.isFinite(size.x);
  }
  if (isFiniteResult) {
    const _Number2 = Number;
    isFiniteResult = Number.isFinite(size.y);
  }
  if (isFiniteResult) {
    const _Number3 = Number;
    isFiniteResult = Number.isFinite(size.width);
  }
  if (isFiniteResult) {
    const _Number4 = Number;
    isFiniteResult = Number.isFinite(size.height);
  }
  if (isFiniteResult) {
    isFiniteResult = size.width > 0;
  }
  if (isFiniteResult) {
    isFiniteResult = size.height > 0;
  }
  if (isFiniteResult) {
    const _Date = Date;
    const obj = { rect: size, source: str, timestamp: Date.now() };
    const result = map.set(id, obj);
    const obj2 = { rect: size, source: str };
    notifyOriginListeners(id, obj2);
  }
}
function clearAppChannelTransitionOrigin(id) {
  const obj = map;
  if (map.has(id)) {
    obj.delete(id);
    notifyOriginListeners(id, null);
  }
}
function arePipLayoutMetasEqual(width, width2) {
  let tmp = width === width2;
  if (!tmp) {
    tmp = null != width && null != width2 && width.width === width2.width && width.height === width2.height && width.stackOffset === width2.stackOffset;
  }
  return tmp;
}
const ChannelTypes = Constants.ChannelTypes;
({ asLaunched: metroImportDefault, getPipOrientationLockStateForFrame: metroImportAll } = FramesConstants);
const jsx = Fragment.jsx;
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let items = [{ code: "(function computeAppChannelZoomStart_AppChannelTransitionTsx1(origin,cardSize,windowHeight){let[FALLBACK_CENTERED_START_SCALE,MIN_PIP_START_SCALE,MAX_PIP_START_SCALE,MIN_ORIGIN_START_SCALE,MAX_ORIGIN_START_SCALE]=this.__closure;const cardWidth=Math.max(1,cardSize.width);const cardHeight=Math.max(1,cardSize.height);const rect=origin==null?null:'rect'in origin?origin.rect:origin;const isPip=origin!=null&&'source'in origin&&origin.source==='pip';if(rect==null||rect.width<=0||rect.height<=0){return{translateX:0,translateY:0,scale:FALLBACK_CENTERED_START_SCALE,scaleY:FALLBACK_CENTERED_START_SCALE,isPip:false};}const cardCenterX=cardWidth/2;const cardCenterY=cardHeight/2;const maxY=Math.max(cardHeight,windowHeight);const originCenterX=Math.max(0,Math.min(cardWidth,rect.x+rect.width/2));const originCenterY=Math.max(0,Math.min(maxY,rect.y+rect.height/2));const widthRatio=rect.width/cardWidth;const heightRatio=rect.height/cardHeight;const scale=isPip?Math.max(MIN_PIP_START_SCALE,Math.min(MAX_PIP_START_SCALE,widthRatio)):Math.max(MIN_ORIGIN_START_SCALE,Math.min(MAX_ORIGIN_START_SCALE,Math.sqrt(Math.max(0,widthRatio*heightRatio))));const pipAspectRatio=scale>0?heightRatio/scale:1;const scaleY=isPip&&pipAspectRatio>=0.8&&pipAspectRatio<=1.25?Math.max(MIN_PIP_START_SCALE,Math.min(MAX_PIP_START_SCALE,heightRatio)):scale;return{translateX:originCenterX-cardCenterX,translateY:originCenterY-cardCenterY,scale:scale,scaleY:scaleY,isPip:isPip};})" }, 0.88, 0.15, 0.85, 0.28, 0.62];
[tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
function computeAppChannelZoomStart(rect, width, arg2) {
  let bound5;
  const bound = Math.max(1, width.width);
  const bound1 = Math.max(1, width.height);
  let tmp3 = null;
  if (null != rect) {
    if ("rect" in rect) {
      rect = rect.rect;
    }
    tmp3 = rect;
  }
  if (null != tmp3) {
    if (tmp3.width > 0) {
      if (tmp3.height > 0) {
        let maxResult;
        const _Math7 = Math;
        const _Math8 = Math;
        const _Math9 = Math;
        const bound2 = Math.max(bound1, arg2);
        const _Math10 = Math;
        const _Math11 = Math;
        const bound3 = Math.max(0, Math.min(bound, tmp3.x + tmp3.width / 2));
        const result = tmp3.width / bound;
        const result1 = tmp3.height / bound1;
        const _Math12 = Math;
        const bound4 = Math.max(0, Math.min(bound2, tmp3.y + tmp3.height / 2));
        if (null != rect && "source" in rect && "pip" === rect.source) {
          const _Math4 = Math;
          maxResult = max(c1, Math.min(c2, result));
        } else {
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          maxResult = max(c3, Math.min(c4, Math.sqrt(Math.max(0, result * result1))));
        }
        let num = 1;
        if (maxResult > 0) {
          num = result1 / maxResult;
        }
        const obj = { translateX: bound3 - bound / 2, translateY: bound4 - bound1 / 2, scale: maxResult, scaleY: bound5, isPip: null != rect && "source" in rect && "pip" === rect.source };
        bound5 = maxResult;
        if (null != rect && "source" in rect && "pip" === rect.source) {
          bound5 = maxResult;
          if (num >= 0.8) {
            bound5 = maxResult;
            if (num <= 1.25) {
              const _Math5 = Math;
              const _Math6 = Math;
              bound5 = Math.max(c1, Math.min(c2, result1));
            }
          }
        }
        return obj;
      }
    }
  }
  return { translateX: 0, translateY: 0, scale: _undefined, scaleY: _undefined, isPip: false };
}
let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11];
computeAppChannelZoomStart.__closure = items1;
computeAppChannelZoomStart.__workletHash = 10626406515032;
computeAppChannelZoomStart.__initData = tmp6;
let items2 = [{ code: "(function resolveCardZoomFrame_AppChannelTransitionTsx2({progress:progress,origin:origin,pipMeta:pipMeta,pipSpecs:pipSpecs,cardSize:cardSize,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:radiusXl,radiusLg:radiusLg}){let[getPictureInPictureBounds,getStackedPosition,computeAppChannelZoomStart,interpolate,Extrapolation,TOP_RADIUS_IN_FLIGHT]=this.__closure;let activeOrigin=origin;if(pipMeta!=null){const size={width:pipMeta.width,height:pipMeta.height};const bounds=getPictureInPictureBounds({windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,size:size,topAvoidance:pipSpecs.top,bottomAvoidance:pipSpecs.bottom});const pos=getStackedPosition(pipMeta.stackOffset,bounds);activeOrigin={rect:{x:pos.x,y:pos.y,width:size.width,height:size.height},source:'pip'};}const start=computeAppChannelZoomStart(activeOrigin,cardSize,windowHeight);const pipCornerRadius=Math.min(64,radiusLg/Math.max(0.2,start.scale));const topRadius=start.isPip?interpolate(progress,[0,0.8,1],[pipCornerRadius,radiusXl,0],Extrapolation.CLAMP):interpolate(progress,[0,0.78,1],[TOP_RADIUS_IN_FLIGHT,radiusXl,0],Extrapolation.CLAMP);const bottomRadius=start.isPip?interpolate(progress,[0,0.8,1],[pipCornerRadius,radiusXl,radiusXl],Extrapolation.CLAMP):radiusXl;return{start:start,topRadius:topRadius,bottomRadius:bottomRadius};})" }, conjureAppPictureInPictureLayout.getPictureInPictureBounds, conjureAppPictureInPictureLayout.getStackedPosition, computeAppChannelZoomStart, _mod1662.interpolate, _mod1662.Extrapolation, 44];
let c0;
let c1;
let c2;
let c3;
let c4;
let c5;
[tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items2;
function resolveCardZoomFrame(arg0) {
  let cardSize;
  let origin;
  let pipMeta;
  let pipSpecs;
  let progress;
  let radiusXl;
  let size1;
  let tmp11;
  let tmp11Result;
  let tmp5Result;
  let tmp7;
  let windowHeight;
  ({ progress, origin, pipMeta, pipSpecs, windowHeight, radiusXl } = arg0);
  ({ cardSize, radiusLg } = arg0);
  if (null != pipMeta) {
    size = { width: null, height: null };
    ({ width: obj2.width, height: obj2.height } = pipMeta);
    const obj4 = { windowWidth: tmp, windowHeight, safeArea: tmp2, size, topAvoidance: null, bottomAvoidance: null };
    ({ top: obj3.topAvoidance, bottom: obj3.bottomAvoidance } = pipSpecs);
    const obj7 = { rect: size1, source: "pip" };
    size1 = { x: null, y: null, width: null, height: null };
    ({ x: obj5.x, y: obj5.y } = _undefined2(pipMeta.stackOffset, _undefined(obj4)));
    ({ width: obj5.width, height: obj5.height } = size);
    origin = obj7;
    _undefined2(pipMeta.stackOffset, _undefined(obj4));
  }
  const tmp3 = _undefined3(origin, cardSize, windowHeight);
  const bound = Math.min(64, radiusLg / Math.max(0.2, tmp3.scale));
  const obj = { start: tmp3, topRadius: tmp5Result, bottomRadius: tmp11Result };
  if (tmp3.isPip) {
    const items = [bound, radiusXl, 0];
    tmp5Result = tmp5(progress, [0, 0.8, 1], items, _undefined4.CLAMP);
    tmp7 = _undefined4;
    tmp11 = tmp5;
  } else {
    const items1 = [c5, radiusXl, 0];
    tmp7 = _undefined4;
    tmp5Result = tmp5(progress, [0, 0.78, 1], items1, _undefined4.CLAMP);
    tmp11 = tmp5;
  }
  tmp11Result = radiusXl;
  if (tmp3.isPip) {
    const items2 = [bound, radiusXl, radiusXl];
    tmp11Result = tmp11(progress, [0, 0.8, 1], items2, tmp7.CLAMP);
  }
  return obj;
}
let items3 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18];
resolveCardZoomFrame.__closure = items3;
resolveCardZoomFrame.__workletHash = 8350182652642;
resolveCardZoomFrame.__initData = tmp12;
let obj = { progress: ReanimatedHelperTypes.createFakeSharedValue(1), enabled: false };
function getAppChannelTransitionOriginEntry(arg0) {
  const value = map.get(arg0);
  let tmp2 = null;
  const obj = map;
  if (null != value) {
    if ("element" === value.source) {
      let obj3;
      const _Date = Date;
      if (Date.now() - value.timestamp > 1000) {
        obj.delete(arg0);
        obj3 = null;
      }
      tmp2 = obj3;
    }
    obj3 = { rect: null, source: null };
    ({ rect: obj2.rect, source: obj2.source } = value);
  }
  return tmp2;
}
ReanimatedHelperTypes = ReanimatedHelperTypes_mod;
const redux = react.createContext(obj);
let closure_19 = { code: "(function AppChannelTransitionTsx3(){let[zoomEnabled,progress]=this.__closure;return zoomEnabled?progress.get():1;})" };
let closure_20 = { code: "(function AppChannelTransitionTsx4(current,previous){let[hasSettledOpenShared,scheduleOnRN,clearAppChannelTransitionOrigin,channelId]=this.__closure;if(current>=0.99){hasSettledOpenShared.set(true);}else if(previous!=null&&previous>0&&current<=0){hasSettledOpenShared.set(false);scheduleOnRN(clearAppChannelTransitionOrigin,channelId);}})" };
let closure_21 = { code: "(function AppChannelTransitionTsx5(){let[zoomEnabled,interpolate,progress,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1};}return{opacity:interpolate(progress.get(),[0,0.75,1],[0,0.52,1],workletClamp)};})" };
let closure_22 = { code: "(function AppChannelTransitionTsx6(){let[zoomEnabled,workletRadiusXl,progress,resolveCardZoomFrame,originShared,hasSettledOpenShared,pipLayoutMetaShared,pipAvoidance,cardSizeShared,windowWidth,windowHeight,safeArea,workletRadiusLg,interpolate,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1,borderTopLeftRadius:0,borderTopRightRadius:0,borderBottomLeftRadius:workletRadiusXl,borderBottomRightRadius:workletRadiusXl,transform:[{translateX:0},{translateY:0},{scaleX:1},{scaleY:1}]};}const p=Math.max(0,Math.min(1,progress.get()));const{start:start,topRadius:topRadius,bottomRadius:bottomRadius}=resolveCardZoomFrame({progress:p,origin:originShared.get(),pipMeta:hasSettledOpenShared.get()?pipLayoutMetaShared.get():null,pipSpecs:pipAvoidance.get(),cardSize:cardSizeShared.get(),windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:workletRadiusXl,radiusLg:workletRadiusLg});const invP=1-p;return{opacity:start.isPip?1:interpolate(p,[0.04,0.26],[0,1],workletClamp),borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius,borderBottomLeftRadius:bottomRadius,borderBottomRightRadius:bottomRadius,transform:[{translateX:start.translateX*invP},{translateY:start.translateY*invP},{scaleX:start.scale+(1-start.scale)*p},{scaleY:start.scaleY+(1-start.scaleY)*p}]};})" };
let closure_23 = { code: "(function AppChannelTransitionTsx7(){let[zoomEnabled,workletRadiusXl,FULL_BLEED_BORDER_WIDTH,progress,resolveCardZoomFrame,originShared,hasSettledOpenShared,pipLayoutMetaShared,pipAvoidance,cardSizeShared,windowWidth,windowHeight,safeArea,workletRadiusLg]=this.__closure;if(!zoomEnabled){return{borderTopLeftRadius:0,borderTopRightRadius:0,borderBottomLeftRadius:workletRadiusXl-FULL_BLEED_BORDER_WIDTH,borderBottomRightRadius:workletRadiusXl-FULL_BLEED_BORDER_WIDTH};}const p=Math.max(0,Math.min(1,progress.get()));const{topRadius:topRadius,bottomRadius:bottomRadius}=resolveCardZoomFrame({progress:p,origin:originShared.get(),pipMeta:hasSettledOpenShared.get()?pipLayoutMetaShared.get():null,pipSpecs:pipAvoidance.get(),cardSize:cardSizeShared.get(),windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:workletRadiusXl,radiusLg:workletRadiusLg});const innerTopRadius=Math.max(0,topRadius-FULL_BLEED_BORDER_WIDTH);const innerBottomRadius=Math.max(0,bottomRadius-FULL_BLEED_BORDER_WIDTH);return{borderTopLeftRadius:innerTopRadius,borderTopRightRadius:innerTopRadius,borderBottomLeftRadius:innerBottomRadius,borderBottomRightRadius:innerBottomRadius};})" };
let closure_24 = { code: "(function AppChannelTransitionTsx8(){let[zoomEnabled,progress,interpolate,workletClamp,BOTTOM_BAR_TRANSLATE_Y]=this.__closure;if(!zoomEnabled){return{opacity:1,transform:[{translateY:0}]};}const p=Math.max(0,Math.min(1,progress.get()));return{opacity:interpolate(p,[0.45,1],[0,1],workletClamp),transform:[{translateY:interpolate(p,[0.45,1],[BOTTOM_BAR_TRANSLATE_Y,0],workletClamp)}]};})" };
let closure_25 = { code: "(function AppChannelTransitionTsx9(){let[zoomEnabled,progress,interpolate,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1};}const p=Math.max(0,Math.min(1,progress.get()));return{opacity:interpolate(p,[0.6,1],[0,1],workletClamp)};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelTransition.tsx");

export const APP_CHANNEL_ZOOM_OPEN_CONFIG = { mass: 1, stiffness: 340, damping: 34, overshootClamping: true, energyThreshold: 0.0001 };
export const APP_CHANNEL_ZOOM_CLOSE_CONFIG = { mass: 1, stiffness: 420, damping: 38, overshootClamping: true, energyThreshold: 0.0001 };
export { setAppChannelTransitionOrigin };
export { getAppChannelTransitionOriginEntry };
export function clearAllAppChannelTransitionOrigins() {
  const arr = Array.from(map.keys());
  map.clear();
  map2.clear();
  const tmp4 = arr[Symbol.iterator]();
  while (tmp4 !== undefined) {
    let tmp7 = notifyOriginListeners(tmp5, null);
    continue;
  }
}
export function registerAppChannelPipRect(arg0, getLiveRect) {
  const result = map2.set(arg0, getLiveRect);
}
export function unregisterAppChannelPipRect(arg0, getLiveRect) {
  const tmp = null != getLiveRect && map2.get(arg0) !== getLiveRect;
  if (!tmp) {
    map2.delete(arg0);
  }
}
export function useIsGuildAppZoomChannel(channelId, showCreateThread) {
  _require = channelId;
  importDefault = showCreateThread;
  const needSubscriptionToAccess = useChannelRoleSubscriptionStatusDefault(channelId).needSubscriptionToAccess;
  const items = [ChannelStore];
  const items1 = [channelId, showCreateThread];
  const obj = require("get initialized");
  let tmp = obj.useStateFromStores(items, () => {
    let tmp2 = null != channelId;
    const tmp = channelId;
    if (tmp2) {
      tmp2 = true !== showCreateThread;
    }
    if (tmp2) {
      const channel = ChannelStore.getChannel(tmp);
      let type;
      if (channel != null) {
        type = channel.type;
      }
      tmp2 = type === ChannelTypes.GUILD_APP;
    }
    return tmp2;
  }, items1) && !needSubscriptionToAccess;
  return tmp;
}
export function measureAppChannelTransitionOrigin(id, current) {
  let closure_0 = id;
  let value = map2.get(id);
  let tmp2 = null;
  if (null != value) {
    size = value();
    let isFiniteResult = null != size;
    if (isFiniteResult) {
      let _Number = Number;
      isFiniteResult = Number.isFinite(size.x);
    }
    if (isFiniteResult) {
      let _Number2 = Number;
      isFiniteResult = Number.isFinite(size.y);
    }
    if (isFiniteResult) {
      let _Number3 = Number;
      isFiniteResult = Number.isFinite(size.width);
    }
    if (isFiniteResult) {
      let _Number4 = Number;
      isFiniteResult = Number.isFinite(size.height);
    }
    if (isFiniteResult) {
      isFiniteResult = size.width > 0;
    }
    if (isFiniteResult) {
      isFiniteResult = size.height > 0;
    }
    let tmp8 = null;
    if (isFiniteResult) {
      tmp8 = size;
    }
    tmp2 = tmp8;
  }
  if (null == tmp2) {
    const tmp12 = null != current && typeof current.measureInWindow === "function";
    if (tmp12) {
      current.measureInWindow((x, y, width, height) => {
        const value = map2.get(id);
        let tmp3 = null;
        if (null != value) {
          size = value();
          let isFiniteResult = null != size;
          if (isFiniteResult) {
            const _Number = Number;
            isFiniteResult = Number.isFinite(size.x);
          }
          if (isFiniteResult) {
            const _Number2 = Number;
            isFiniteResult = Number.isFinite(size.y);
          }
          if (isFiniteResult) {
            const _Number3 = Number;
            isFiniteResult = Number.isFinite(size.width);
          }
          if (isFiniteResult) {
            const _Number4 = Number;
            isFiniteResult = Number.isFinite(size.height);
          }
          if (isFiniteResult) {
            isFiniteResult = size.width > 0;
          }
          if (isFiniteResult) {
            isFiniteResult = size.height > 0;
          }
          let tmp9 = null;
          if (isFiniteResult) {
            tmp9 = size;
          }
          tmp3 = tmp9;
        }
        if (null == tmp3) {
          const size1 = { x, y, width, height };
          setAppChannelTransitionOrigin(id, size1, "element");
        } else {
          setAppChannelTransitionOrigin(id, tmp3, "pip");
        }
      });
    }
  } else {
    let tmp9 = setAppChannelTransitionOrigin;
    setAppChannelTransitionOrigin(id, tmp2, "pip");
  }
}
export { computeAppChannelZoomStart };
export function AppChannelTransitionProvider(children) {
  const progress = children.progress;
  const enabled = children.enabled;
  const items = [progress, enabled];
  return <redux.Provider value={react.useMemo(() => ({ progress, enabled }), items)}>{arg0.children}</redux.Provider>;
}
export function useAppChannelZoomTransitionStyles(id, arg1, frame) {
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp79;
  let tmp80;
  let tmp83;
  let tmp84;
  let tmp85;
  let tmp86;
  let tmp87;
  let width;
  _require = id;
  let enabled = arg1;
  importDefault = frame;
  let obj = width;
  const context = width.useContext(closure_17);
  const progress = context.progress;
  if (arg1) {
    enabled = context.enabled;
  }
  const tmp2 = importDefault;
  let tmp3 = enabled;
  size = require("useWindowDimensions")();
  width = size.width;
  const height = size.height;
  const tmp4 = require("useSafeAreaInsets")();
  const tmp5 = require("usePIPAvoidanceSpecs")(tmp4);
  let tmp6 = _require;
  let obj2 = require("get initialized");
  let items = [enabled, frame, width];
  const stateFromStores = obj2.useStateFromStores(require("conjureAppPictureInPictureFrames").FLOATING_APP_STORES, function() {
    let num4;
    let tmp = enabled;
    if (tmp) {
      if (null != set) {
        frame = height.getFrame(tmp2.id);
        const obj6 = height;
        if (frame == null) {
          frame = tmp2;
        }
        let obj = id(enabled[14]);
        if (obj.canFloat(frame)) {
          const tmp8 = sharedValue1(frame);
          const tmp5Result = id(enabled[8]);
          const pictureInPictureSize = tmp5Result.getPictureInPictureSize(width, sharedValue3(tmp8));
          const tmp5Result3 = id(enabled[14]);
          const conjureAppPictureInPictureFrameIds = tmp5Result3.getConjureAppPictureInPictureFrameIds();
          const found = conjureAppPictureInPictureFrameIds.filter((item) => item !== set.id);
          const _Set = Set;
          const _Math = Math;
          const self = this;
          const self2 = this;
          set = new Set(found.slice(Math.max(0, found.length - (tmp5(tmp6[14]).MAX_FLOATING_APPS - 1))));
          const allFrames = obj6.getAllFrames();
          const mapped = allFrames.map((id) => id.id);
          const found1 = mapped.filter((item) => {
            const hasItem = item === set.id || set.has(item);
            return hasItem;
          });
          const index = found1.indexOf(tmp2.id);
          if (-1 === index) {
            return null;
          } else {
            const mapped1 = found1.map((item) => {
              const tmp = metroImportDefault;
              if (item !== set.id) {
                frame = FramesStore.getFrame(item);
              }
              const tmpResult = tmp(frame);
              const obj = conjureAppPictureInPictureLayout;
              return obj.getPictureInPictureSize(width, metroImportAll(tmpResult)).height;
            });
            size = { width: null, height: null, stackOffset: num4 };
            ({ width: obj5.width, height: obj5.height } = pictureInPictureSize);
            const tmp5Result4 = id(enabled[8]);
            num4 = tmp5Result4.getStackOffsets(mapped1)[index];
            if (num4 == null) {
              num4 = 0;
            }
            return size;
          }
        } else {
          return null;
        }
      }
    }
    return null;
  }, items, arePipLayoutMetasEqual);
  let tmp8 = require("module_1662");
  let tmp9 = null;
  const useSharedValue = tmp8.useSharedValue;
  if (enabled) {
    let obj3 = map;
    let value = map.get(id);
    let tmp11 = null;
    if (null != value) {
      if ("element" === value.source) {
        let obj5;
        let _Date = Date;
        let num = 1000;
        if (Date.now() - value.timestamp > 1000) {
          const deleteResult = obj3.delete(id);
          obj5 = null;
        }
        tmp11 = obj5;
      }
      obj5 = { rect: null, source: null };
      ({ rect: obj4.rect, source: obj4.source } = value);
    }
    tmp9 = tmp11;
  }
  const sharedValue = useSharedValue(tmp9);
  let tmp6Result = tmp6(tmp3[9]);
  const sharedValue1 = tmp6Result.useSharedValue(stateFromStores);
  const tmp6Result9 = tmp6(tmp3[9]);
  const sharedValue2 = tmp6Result9.useSharedValue(progress.get() >= 0.99);
  const tmp6Result10 = tmp6(tmp3[9]);
  const size1 = { width: Math.max(1, width), height: Math.max(1, height - 84) };
  const sharedValue3 = tmp6Result10.useSharedValue(size1);
  let items1 = [id, enabled, sharedValue];
  const effect = obj.useEffect(function() {
    let tmp = enabled;
    if (tmp) {
      let obj = map;
      set = sharedValue.set;
      let value = map.get(closure_0);
      let tmp6 = null;
      if (null != value) {
        if ("element" === value.source) {
          let obj4;
          const _Date = Date;
          if (Date.now() - value.timestamp > 1000) {
            obj.delete(tmp3);
            obj4 = null;
          }
          tmp6 = obj4;
        }
        obj4 = { rect: null, source: null };
        ({ rect: obj2.rect, source: obj2.source } = value);
      }
      let result = set(tmp6);
      const fn = (arg0) => {
        const result = sharedValue.set(arg0);
      };
      closure_0 = tmp3;
      let value2 = map1.get(tmp3);
      const obj3 = map1;
      if (null == value2) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        const set1 = new Set();
        const result1 = obj3.set(tmp3, set1);
        value2 = set1;
      }
      value2.add(fn);
      return () => {
        const value = closure_2_11.get(closure_0);
        const obj = closure_2_11;
        const tmp = closure_0;
        if (null != value) {
          value.delete(fn);
          if (0 === value.size) {
            obj.delete(tmp);
          }
        }
      };
    }
  }, items1);
  let items2 = [stateFromStores, sharedValue1];
  const effect1 = obj.useEffect(() => {
    const result = sharedValue1.set(stateFromStores);
  }, items2);
  const items3 = [width, height, sharedValue3];
  const effect2 = obj.useEffect(() => {
    size = { width: Math.max(1, width), height: Math.max(1, height - 84) };
    const result = sharedValue3.set(size);
  }, items3);
  const items4 = [closure_19, enabled, progress];
  let c0;
  let c1;
  [tmp22, tmp23, tmp24] = items4;
  const tmp6Result11 = tmp6(tmp3[9]);
  class AppChannelTransitionTsx3 {
    constructor() {
      let num = 1;
      if (c0) {
        num = _undefined.get();
      }
      return num;
    }
  }
  const items5 = [tmp23, tmp24];
  AppChannelTransitionTsx3.__closure = items5;
  AppChannelTransitionTsx3.__workletHash = 16843403146934;
  AppChannelTransitionTsx3.__initData = tmp22;
  const items6 = [closure_20, sharedValue2, , , ];
  const useAnimatedReaction = tmp6Result11.useAnimatedReaction;
  items6[2] = tmp6(tmp3[15]).scheduleOnRN;
  items6[3] = clearAppChannelTransitionOrigin;
  items6[4] = id;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  [tmp25, tmp26, tmp27, tmp28, tmp29] = items6;
  class AppChannelTransitionTsx4 {
    constructor(arg0, arg1) {
      if (arg0 >= 0.99) {
        const result = _undefined.set(true);
      } else {
        const tmp3 = null != arg1 && arg1 > 0 && arg0 <= 0;
        if (tmp3) {
          const result1 = _undefined.set(false);
          _undefined2(c2, c3);
        }
      }
    }
  }
  const items7 = [tmp26, tmp27, tmp28, tmp29];
  AppChannelTransitionTsx4.__closure = items7;
  AppChannelTransitionTsx4.__workletHash = 4798657236354;
  AppChannelTransitionTsx4.__initData = tmp25;
  const animatedReaction = useAnimatedReaction(AppChannelTransitionTsx3, AppChannelTransitionTsx4);
  const items8 = [sharedValue3];
  const callback = obj.useCallback((nativeEvent) => {
    ({ width, height } = nativeEvent.nativeEvent.layout);
    const tmp = width > 0 && height > 0;
    if (tmp) {
      size = { width, height };
      const result = sharedValue3.set(size);
    }
  }, items8);
  const CLAMP = tmp6(tmp3[9]).Extrapolation.CLAMP;
  const xl = tmp2(tmp3[16]).radii.xl;
  const lg = tmp2(tmp3[16]).radii.lg;
  const items9 = [closure_21, enabled, , , ];
  const useAnimatedStyle = tmp6(tmp3[9]).useAnimatedStyle;
  tmp6(tmp3[9]);
  items9[2] = tmp6(tmp3[9]).interpolate;
  items9[3] = progress;
  items9[4] = CLAMP;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp33, tmp34, tmp35, tmp36, tmp37] = items9;
  class AppChannelTransitionTsx5 {
    constructor() {
      let obj;
      const tmp = c0;
      if (tmp) {
        obj = { opacity: _undefined(_undefined2.get(), [0, 0.75, 1], [0, 0.52, 1], c3) };
        const obj2 = { opacity: _undefined(_undefined2.get(), [0, 0.75, 1], [0, 0.52, 1], c3) };
      } else {
        obj = { opacity: 1 };
      }
      return obj;
    }
  }
  const items10 = [tmp34, tmp35, tmp36, tmp37];
  AppChannelTransitionTsx5.__closure = items10;
  AppChannelTransitionTsx5.__workletHash = 7458362179685;
  AppChannelTransitionTsx5.__initData = tmp33;
  const animatedStyle = useAnimatedStyle(AppChannelTransitionTsx5);
  const items11 = [closure_22, enabled, xl, progress, resolveCardZoomFrame, sharedValue, sharedValue2, sharedValue1, tmp5, sharedValue3, width, height, tmp4, lg, , ];
  const useAnimatedStyle2 = tmp6(tmp3[9]).useAnimatedStyle;
  tmp6(tmp3[9]);
  items11[14] = tmp6(tmp3[9]).interpolate;
  items11[15] = CLAMP;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  let c14;
  [tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56] = items11;
  const tmp40 = resolveCardZoomFrame;
  class AppChannelTransitionTsx6 {
    constructor() {
      let bottomRadius;
      let items;
      let items1;
      let start;
      let topRadius;
      let value;
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.max(0, Math.min(1, _undefined2.get()));
        const obj2 = { progress: bound, origin: _undefined3.get(), pipMeta: value, pipSpecs: _undefined6.get(), cardSize: _undefined7.get(), windowWidth, windowHeight, safeArea, radiusXl: _undefined, radiusLg };
        value = null;
        if (_undefined4.get()) {
          value = _undefined5.get();
        }
        ({ start, topRadius, bottomRadius } = _undefined(obj2));
        const diff = 1 - bound;
        let num3 = 1;
        _undefined(obj2);
        if (!start.isPip) {
          num3 = _undefined8(bound, [0.04, 0.26], [0, 1], c14);
        }
        const obj3 = { opacity: num3, borderTopLeftRadius: topRadius, borderTopRightRadius: topRadius, borderBottomLeftRadius: bottomRadius, borderBottomRightRadius: bottomRadius, transform: items };
        items = [{ translateX: start.translateX * diff }, , , ];
        const obj4 = { translateX: start.translateX * diff };
        const obj5 = { translateY: start.translateY * diff };
        items[1] = obj5;
        const obj6 = { scaleX: start.scale + (1 - start.scale) * bound };
        items[2] = obj6;
        const obj7 = { scaleY: start.scaleY + (1 - start.scaleY) * bound };
        items[3] = obj7;
        return obj3;
      } else {
        const obj = { opacity: 1, borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: _undefined, borderBottomRightRadius: _undefined, transform: items1 };
        items1 = [{ translateX: 0 }, { translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }];
        return obj;
      }
    }
  }
  const items12 = [tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56];
  AppChannelTransitionTsx6.__closure = items12;
  AppChannelTransitionTsx6.__workletHash = 3982250180292;
  AppChannelTransitionTsx6.__initData = tmp41;
  const animatedStyle2 = useAnimatedStyle2(AppChannelTransitionTsx6);
  const items13 = [closure_23, enabled, xl, 1, progress, tmp40, sharedValue, sharedValue2, sharedValue1, tmp5, sharedValue3, width, height, tmp4, lg];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  [tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72] = items13;
  const tmp6Result14 = tmp6(tmp3[9]);
  class AppChannelTransitionTsx7 {
    constructor() {
      let value;
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const obj2 = { progress: Math.max(0, Math.min(1, _undefined.get())), origin: _undefined2.get(), pipMeta: value, pipSpecs: _undefined5.get(), cardSize: _undefined6.get(), windowWidth, windowHeight, safeArea, radiusXl, radiusLg };
        value = null;
        const tmp6 = c4;
        if (_undefined3.get()) {
          value = _undefined4.get();
        }
        const tmp6Result = tmp6(obj2);
        const _Math3 = Math;
        const bottomRadius = tmp6Result.bottomRadius;
        const bound = Math.max(0, tmp6Result.topRadius - c2);
        const _Math4 = Math;
        const bound1 = Math.max(0, bottomRadius - c2);
        return { borderTopLeftRadius: bound, borderTopRightRadius: bound, borderBottomLeftRadius: bound1, borderBottomRightRadius: bound1 };
      } else {
        return { borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: radiusXl - c2, borderBottomRightRadius: radiusXl - c2 };
      }
    }
  }
  const items14 = [tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72];
  AppChannelTransitionTsx7.__closure = items14;
  AppChannelTransitionTsx7.__workletHash = 13206388088248;
  AppChannelTransitionTsx7.__initData = tmp58;
  const animatedStyle1 = tmp6Result14.useAnimatedStyle(AppChannelTransitionTsx7);
  const items15 = [closure_24, enabled, progress, , , ];
  const useAnimatedStyle3 = tmp6(tmp3[9]).useAnimatedStyle;
  tmp6(tmp3[9]);
  items15[3] = tmp6(tmp3[9]).interpolate;
  items15[4] = CLAMP;
  items15[5] = 8;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp75, tmp76, tmp77, tmp78, tmp79, tmp80] = items15;
  class AppChannelTransitionTsx8 {
    constructor() {
      let items;
      let items1;
      let items2;
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.max(0, Math.min(1, _undefined.get()));
        const obj2 = { opacity: _undefined2(bound, [0.45, 1], [0, 1], c3), transform: items1 };
        const obj3 = { translateY: _undefined2(bound, [0.45, 1], items, c3) };
        items = [c4, 0];
        items1 = [obj3];
        return obj2;
      } else {
        const obj = { opacity: 1, transform: items2 };
        items2 = [{ translateY: 0 }];
        return obj;
      }
    }
  }
  const items16 = [tmp76, tmp77, tmp78, tmp79, tmp80];
  AppChannelTransitionTsx8.__closure = items16;
  AppChannelTransitionTsx8.__workletHash = 1535220976585;
  AppChannelTransitionTsx8.__initData = tmp75;
  const animatedStyle3 = useAnimatedStyle3(AppChannelTransitionTsx8);
  const items17 = [closure_25, enabled, progress, , ];
  const useAnimatedStyle4 = tmp6(tmp3[9]).useAnimatedStyle;
  tmp6(tmp3[9]);
  items17[3] = tmp6(tmp3[9]).interpolate;
  items17[4] = CLAMP;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp83, tmp84, tmp85, tmp86, tmp87] = items17;
  class AppChannelTransitionTsx9 {
    constructor() {
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const obj = { opacity: _undefined2(Math.max(0, Math.min(1, _undefined.get())), [0.6, 1], [0, 1], c3) };
        return obj;
      } else {
        return { opacity: 1 };
      }
    }
  }
  const items18 = [tmp84, tmp85, tmp86, tmp87];
  AppChannelTransitionTsx9.__closure = items18;
  AppChannelTransitionTsx9.__workletHash = 451949630856;
  AppChannelTransitionTsx9.__initData = tmp83;
  let obj6 = { zoomEnabled: enabled, onCardLayout: callback, backdropStyle: animatedStyle, cardStyle: animatedStyle2, viewportStyle: animatedStyle1, bottomBarStyle: animatedStyle3, toastsStyle: useAnimatedStyle4(AppChannelTransitionTsx9) };
  return obj6;
}
