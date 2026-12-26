// Module ID: 20486
// Function ID: 20487
// Name: VoicePanelDockSheet
// Dependencies: [19, 17, 12117, 12141, 21, 12155, 5916, 575, 5395, 1662, 12116, 20487, 19223, 2]
// Exports: VoicePanelContentWithDock, getDockSheetShadowOpacity, getDockSheetShape, getDockSheetSurfaceStyle, getDockSheetTransform, useDockSheetSurfaceFills

// Module 20486 (VoicePanelDockSheet)
import react_native from "react-native" /* 17 */;
import _mod1662 from "module_1662" /* 1662 */;
import ColorUtils from "ColorUtils" /* 5395 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 12116 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12155 */;
import VoicePanelDockDefault from "VoicePanelDock" /* 19223 */;
import useVoicePanelDockStatusDefault from "useVoicePanelDockStatus" /* 20487 */;
import react from "react" /* 19 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12117 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 12141 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let diff, opacity, tmp4;

let DOCK_PRESS_EXTENSION;
let DOCK_SETTLE_PROGRESS;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp;
let tmp10;
let tmp11;
let tmp12;
let tmp13;
let tmp14;
let tmp15;
let tmp16;
let tmp17;
let tmp18;
let tmp19;
let tmp20;
let tmp21;
let tmp22;
let tmp23;
let tmp5;
let tmp6;
let tmp7;
let tmp8;
let tmp9;
const _modDef1662 = tmp(1662);
const StyleSheet = react_native.StyleSheet;
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
const DEFAULT_BORDER_RADIUS = VoicePanelConstants.DEFAULT_BORDER_RADIUS;
({ DOCK_SETTLE_PROGRESS, DOCK_PRESS_EXTENSION } = VoicePanelDockConstants);
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let items = [{ code: "(function getDockSheetTransform_VoicePanelDockSheetTsx1({connected:connected,progress:progress,wrapperDimensions:wrapperDimensions,dockHeight:dockHeight,dockBottom:dockBottom,dockJoinMorphOrigin:dockJoinMorphOrigin,dockEntryProgress:dockEntryProgress,sheetExitProgress:sheetExitProgress,dockPressProgress:dockPressProgress}){let[getDockRect,shrinkDockAroundCenter,scaleDockAroundCenter,DOCK_PRESS_EXTENSION]=this.__closure;const{drawerWidth:drawerWidth,drawerHeight:drawerHeight,drawerX:drawerX,drawerY:drawerY}=wrapperDimensions;if(!connected&&progress<=0||drawerWidth<=0||drawerHeight<=0){return null;}const fullRect={x:drawerX,y:drawerY,width:drawerWidth,height:drawerHeight};const restRect={...getDockRect(fullRect,dockHeight),y:drawerY+Math.max(Math.max(dockBottom-drawerY,drawerHeight)-dockHeight,0)};const origin=dockJoinMorphOrigin!=null?{...dockJoinMorphOrigin,height:drawerHeight*(dockJoinMorphOrigin.width/drawerWidth)}:fullRect;const geometry=shrinkDockAroundCenter(progress,origin,restRect);const{translateX:translateX,translateY:translateY,scale:scale}=scaleDockAroundCenter(geometry,drawerWidth,drawerHeight);const onScreenHeight=dockHeight+(drawerHeight-dockHeight)*(1-progress);const offscreen=(1-dockEntryProgress+sheetExitProgress)*onScreenHeight;const pressExtension=dockPressProgress*DOCK_PRESS_EXTENSION;return{translateX:translateX,translateY:translateY+offscreen-pressExtension,scale:scale};})" }, VoicePanelSheetMorph.getDockRect, VoicePanelSheetMorph.shrinkDockAroundCenter, VoicePanelSheetMorph.scaleDockAroundCenter, DOCK_PRESS_EXTENSION];
[tmp5, tmp6, tmp7, tmp8, tmp9] = items;
function getDockSheetTransform(connected) {
  let dockHeight;
  let dockJoinMorphOrigin;
  let drawerHeight;
  let drawerWidth;
  let drawerY;
  let progress;
  let wrapperDimensions;
  ({ progress, wrapperDimensions, dockHeight, dockJoinMorphOrigin } = connected);
  ({ drawerWidth, drawerHeight, drawerY } = wrapperDimensions);
  if (connected.connected) {
    if (drawerWidth > 0) {
      if (drawerHeight > 0) {
        size = { x: tmp5, y: drawerY, width: drawerWidth, height: drawerHeight };
        const obj2 = { y: drawerY + Math.max(Math.max(tmp - drawerY, drawerHeight) - dockHeight, 0) };
        const merged = Object.assign(_undefined(size, dockHeight));
        const _Math = Math;
        const _Math2 = Math;
        let tmp9 = size;
        if (null != dockJoinMorphOrigin) {
          const obj = { height: drawerHeight * (dockJoinMorphOrigin.width / drawerWidth) };
          const merged1 = Object.assign(dockJoinMorphOrigin);
          tmp9 = obj;
        }
        const tmp12 = _undefined3(_undefined2(progress, tmp9, obj2), drawerWidth, drawerHeight);
        return { translateX: tmp12.translateX, translateY: tmp12.translateY + (1 - tmp2 + tmp3) * (dockHeight + (drawerHeight - dockHeight) * (1 - progress)) - tmp4 * c3, scale: tmp12.scale };
      }
    }
  }
  return null;
}
let items1 = [tmp6, tmp7, tmp8, tmp9];
getDockSheetTransform.__closure = items1;
getDockSheetTransform.__workletHash = 3423331622410;
getDockSheetTransform.__initData = tmp5;
let items2 = [{ code: "(function getDockSheetShape_VoicePanelDockSheetTsx2({connected:connected,dockJoinMorphOrigin:dockJoinMorphOrigin,sheetMorphProgress:sheetMorphProgress,sheetLeft=0,sheetWidth:sheetWidth,wrapperDimensions:wrapperDimensions}){let[DEFAULT_BORDER_RADIUS,interpolate,Extrapolation]=this.__closure;const{drawerWidth:drawerWidth,drawerHeight:drawerHeight}=wrapperDimensions;const startRadius=dockJoinMorphOrigin!=null&&dockJoinMorphOrigin.width>0?DEFAULT_BORDER_RADIUS*(drawerWidth/dockJoinMorphOrigin.width):0;const topRadius=connected?interpolate(sheetMorphProgress,[0,1],[DEFAULT_BORDER_RADIUS,startRadius],Extrapolation.CLAMP):DEFAULT_BORDER_RADIUS;const bottomRadius=connected?0:DEFAULT_BORDER_RADIUS;return{marginLeft:sheetLeft,width:(sheetWidth!==null&&sheetWidth!==void 0?sheetWidth:drawerWidth)-sheetLeft,height:drawerHeight,borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius,borderBottomLeftRadius:bottomRadius,borderBottomRightRadius:bottomRadius};})" }, DEFAULT_BORDER_RADIUS, _mod1662.interpolate, _mod1662.Extrapolation];
[tmp10, tmp11, tmp12, tmp13] = items2;
function getDockSheetShape(arg0) {
  let connected;
  let dockJoinMorphOrigin;
  let sheetLeft;
  let sheetMorphProgress;
  let sheetWidth;
  let tmp2;
  let tmp3;
  let wrapperDimensions;
  ({ connected, dockJoinMorphOrigin, sheetMorphProgress, sheetLeft } = arg0);
  if (sheetLeft === undefined) {
    sheetLeft = 0;
  }
  ({ sheetWidth, wrapperDimensions } = arg0);
  const drawerWidth = wrapperDimensions.drawerWidth;
  let num = 0;
  const drawerHeight = wrapperDimensions.drawerHeight;
  if (null != dockJoinMorphOrigin) {
    num = 0;
    if (dockJoinMorphOrigin.width > 0) {
      num = c0 * (drawerWidth / dockJoinMorphOrigin.width);
    }
  }
  if (connected) {
    const items = [c0, num];
    tmp3 = _undefined(sheetMorphProgress, [0, 1], items, _undefined2.CLAMP);
    tmp2 = c0;
  } else {
    tmp2 = c0;
    tmp3 = c0;
  }
  let num2 = 0;
  if (!connected) {
    num2 = tmp2;
  }
  size = { marginLeft: sheetLeft, width: sheetWidth - sheetLeft, height: drawerHeight, borderTopLeftRadius: tmp3, borderTopRightRadius: tmp3, borderBottomLeftRadius: num2, borderBottomRightRadius: num2 };
  if (sheetWidth == null) {
    sheetWidth = drawerWidth;
  }
  return size;
}
const items3 = [tmp11, tmp12, tmp13];
getDockSheetShape.__closure = items3;
getDockSheetShape.__workletHash = 1319628529884;
getDockSheetShape.__initData = tmp10;
const items4 = [{ code: "(function getDockSheetSurfaceStyle_VoicePanelDockSheetTsx3(inputs,{pressedFill:pressedFill,restingFill:restingFill,fullscreenFill:fullscreenFill,prejoinFill:prejoinFill}){let[interpolateColor,JOIN_SETTLE_PROGRESS,DOCK_SETTLE_PROGRESS,getDockSheetShape,VoicePanelModes]=this.__closure;const{connected:connected,dockPressProgress:dockPressProgress,dockJoinMorphOrigin:dockJoinMorphOrigin,mode:mode,sheetMorphProgress:sheetMorphProgress}=inputs;const joining=dockJoinMorphOrigin!=null;const fill=connected?interpolateColor(sheetMorphProgress,[0,joining?JOIN_SETTLE_PROGRESS:DOCK_SETTLE_PROGRESS,1],[interpolateColor(dockPressProgress,[0,1],[restingFill,pressedFill]),pressedFill,joining?prejoinFill:fullscreenFill]):prejoinFill;return{...getDockSheetShape(inputs),backgroundColor:fill,pointerEvents:mode===VoicePanelModes.DISMISSED?'none':'auto'};})" }, _mod1662.interpolateColor, 0.03, DOCK_SETTLE_PROGRESS, getDockSheetShape, VoicePanelModes];
let c3;
let c4;
[tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items4;
function getDockSheetSurfaceStyle(dockJoinMorphOrigin, arg1) {
  let fullscreenFill;
  let prejoinFill;
  let pressedFill;
  let str;
  ({ pressedFill, fullscreenFill, prejoinFill } = arg1);
  let tmp6Result = prejoinFill;
  const mode = dockJoinMorphOrigin.mode;
  if (dockJoinMorphOrigin.connected) {
    const items = [0, null != dockJoinMorphOrigin.dockJoinMorphOrigin ? c1 : c2, 1];
    const items1 = [tmp, pressedFill];
    const items2 = [_undefined(tmp2, [0, 1], items1), pressedFill, ];
    if (null != dockJoinMorphOrigin.dockJoinMorphOrigin) {
      fullscreenFill = prejoinFill;
    }
    items2[2] = fullscreenFill;
    tmp6Result = tmp6(tmp3, items, items2);
  }
  const obj = { backgroundColor: tmp6Result, pointerEvents: str };
  const merged = Object.assign(_undefined(dockJoinMorphOrigin));
  str = "auto";
  if (mode === _undefined2.DISMISSED) {
    str = "none";
  }
  return obj;
}
const items5 = [tmp15, tmp16, tmp17, tmp18, tmp19];
getDockSheetSurfaceStyle.__closure = items5;
getDockSheetSurfaceStyle.__workletHash = 735853986892;
getDockSheetSurfaceStyle.__initData = tmp14;
const items6 = [{ code: "(function getDockSheetShadowOpacity_VoicePanelDockSheetTsx4(dockPressProgress,sheetMorphProgress){let[interpolate,DOCK_SETTLE_PROGRESS,Extrapolation]=this.__closure;return Math.max(dockPressProgress,interpolate(sheetMorphProgress,[0,DOCK_SETTLE_PROGRESS],[0,1],Extrapolation.CLAMP));})" }, _mod1662.interpolate, DOCK_SETTLE_PROGRESS, _mod1662.Extrapolation];
let c0;
let c1;
let c2;
[tmp20, tmp21, tmp22, tmp23] = items6;
function getDockSheetShadowOpacity(arg0, arg1) {
  const items = [0, c1];
  return Math.max(arg0, _undefined(arg1, items, [0, 1], _undefined2.CLAMP));
}
const items7 = [tmp21, tmp22, tmp23];
getDockSheetShadowOpacity.__closure = items7;
getDockSheetShadowOpacity.__workletHash = 12557842886465;
getDockSheetShadowOpacity.__initData = tmp20;
let closure_9 = { code: "(function VoicePanelDockSheetTsx5(){let[dockMinimizeProgress,wrapperDimensions,dockJoinMorphOrigin,isDockConnected,mode,VoicePanelModes,SHEET_MORPH_JOINING_PANEL_FADE,isRemoteDrawer,SHEET_MORPH_REMOTE_DRAWER_CLOSING_FADE,isDockExpanding,SHEET_MORPH_EXPANDING_PANEL_FADE,SHEET_MORPH_DOCKING_PANEL_FADE,getSheetMorphFadeProgress,isRemoteDrawerShown,dockContentSwap,isDockRowTouchable]=this.__closure;const progress=1-dockMinimizeProgress.get();const{drawerHeight:drawerHeight}=wrapperDimensions.get();const isJoining=dockJoinMorphOrigin.get()!=null;if(!isDockConnected.get()||drawerHeight<=0){const isShowingContent=mode.get()!==VoicePanelModes.PIP||isJoining;return{opacity:isShowingContent?1:0,pointerEvents:'box-none'};}const fade=isJoining?SHEET_MORPH_JOINING_PANEL_FADE:isRemoteDrawer.get()?SHEET_MORPH_REMOTE_DRAWER_CLOSING_FADE:isDockExpanding.get()?SHEET_MORPH_EXPANDING_PANEL_FADE:SHEET_MORPH_DOCKING_PANEL_FADE;const fadeProgress=getSheetMorphFadeProgress(progress,fade.start,fade.end);return{opacity:!isJoining&&isRemoteDrawerShown.get()?1:Math.max(dockContentSwap.get(),fadeProgress),pointerEvents:isDockRowTouchable(progress)?'none':'box-none'};})" };
let closure_10 = react.memo(function SheetFullscreenContent(children) {
  let dockContentSwap;
  let dockJoinMorphOrigin;
  let dockMinimizeProgress;
  let isDockConnected;
  let isDockExpanding;
  let isRemoteDrawer;
  let isRemoteDrawerShown;
  let items2;
  let mode;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let wrapperDimensions;
  children = children.children;
  let tmp2 = dependencyMap;
  const context = react.useContext(VoicePanelStateContextDefault);
  ({ dockContentSwap, isDockConnected, isDockExpanding, isRemoteDrawer, isRemoteDrawerShown, dockJoinMorphOrigin, mode, dockMinimizeProgress, wrapperDimensions } = context);
  const items = [closure_9, dockMinimizeProgress, wrapperDimensions, dockJoinMorphOrigin, isDockConnected, mode, VoicePanelModes, , , , , , , , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  items[7] = VoicePanelSheetMorph.SHEET_MORPH_JOINING_PANEL_FADE;
  items[8] = isRemoteDrawer;
  items[9] = VoicePanelSheetMorph.SHEET_MORPH_REMOTE_DRAWER_CLOSING_FADE;
  items[10] = isDockExpanding;
  items[11] = VoicePanelSheetMorph.SHEET_MORPH_EXPANDING_PANEL_FADE;
  items[12] = VoicePanelSheetMorph.SHEET_MORPH_DOCKING_PANEL_FADE;
  items[13] = VoicePanelSheetMorph.getSheetMorphFadeProgress;
  items[14] = isRemoteDrawerShown;
  items[15] = dockContentSwap;
  items[16] = VoicePanelSheetMorph.isDockRowTouchable;
  let c0;
  let c1;
  let c2;
  let c3;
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
  let c15;
  [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items;
  class VoicePanelDockSheetTsx5 {
    constructor() {
      diff = 1 - closure_0.get();
      drawerHeight = closure_1.get().drawerHeight;
      tmp2 = null != closure_2.get();
      if (closure_3.get()) {
        num = 0;
        if (drawerHeight > 0) {
          if (tmp2) {
            tmp5 = closure_6;
          } else {
            tmp3 = closure_7;
            if (closure_7.get()) {
              tmp5 = closure_8;
            } else {
              tmp4 = closure_9;
              tmp5 = closure_9.get() ? closure_10 : closure_11;
            }
          }
          tmp6 = closure_12;
          if (tmp2) {
            tmp9 = globalThis;
            _Math = Math;
            tmp10 = closure_14;
            num2 = Math.max(closure_14.get(), tmp7);
          } else {
            tmp8 = closure_13;
            num2 = 1;
          }
          obj = { opacity: null, pointerEvents: null };
          obj.opacity = num2;
          tmp11 = closure_15;
          str = "box-none";
          if (closure_15(diff)) {
            str = "none";
          }
          obj.pointerEvents = str;
          return obj;
        }
      }
      if (closure_4.get() !== closure_5.PIP) {
        opacity = 1;
      } else {
        opacity = 0;
      }
      return { opacity, pointerEvents: "box-none" };
    }
  }
  const items1 = [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  VoicePanelDockSheetTsx5.__closure = items1;
  VoicePanelDockSheetTsx5.__workletHash = 10153951810125;
  VoicePanelDockSheetTsx5.__initData = tmp5;
  const animatedStyle = useAnimatedStyle(VoicePanelDockSheetTsx5);
  let obj = { style: items2, children };
  items2 = [StyleSheet.absoluteFill, animatedStyle];
  return metroRequire(_modDef1662.View, obj);
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockSheet.tsx");

export { getDockSheetTransform };
export function useDockSheetSurfaceFills() {
  let token;
  let token1;
  let token2;
  let obj = token(token2[6]);
  token = obj.useToken(token1(token2[7]).colors.BACKGROUND_BASE_LOW);
  let obj2 = token(token2[6]);
  token1 = obj2.useToken(token1(token2[7]).colors.MOBILE_VOICE_PANEL_BACKGROUND);
  const obj3 = token(token2[6]);
  token2 = obj3.useToken(token1(token2[7]).colors.BACKGROUND_BASE_LOWER);
  const items = [token1, token2, token];
  return react.useMemo(() => {
    let obj2;
    const obj = { pressedFill: token, restingFill: obj2.hexWithOpacity(token, 0), fullscreenFill: token1, prejoinFill: token2 };
    obj2 = ColorUtils;
    return obj;
  }, items);
}
export { getDockSheetShape };
export { getDockSheetSurfaceStyle };
export { getDockSheetShadowOpacity };
export function VoicePanelContentWithDock(children) {
  let items;
  children = children.children;
  useVoicePanelDockStatusDefault();
  const obj = { children: items };
  items = [metroRequire(closure_10, { children }), metroRequire(VoicePanelDockDefault, {})];
  return metroImportAll(metroImportDefault, obj);
}
