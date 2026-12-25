// Module ID: 16305
// Function ID: 16306
// Name: VoicePanelStreamPreview
// Dependencies: [32, 19, 17, 5986, 502, 21, 1662, 5939, 5398, 575, 14977, 504, 5987, 5951, 14970, 6121, 5925, 1114, 2]
// Exports: VoicePanelStreamPreview

// Module 16305 (VoicePanelStreamPreview)
import nativeDefault from "native" /* 575 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5987 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5986 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import module_1662_mod from "module_1662" /* 1662 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let Pressable;
let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let size;
({ StyleSheet: hasOwnProperty, View: metroRequire, Pressable } = react_native);
({ jsx: c9, jsxs: c10 } = Fragment);
let module_1662 = module_1662_mod;
let closure_11 = module_1662.createAnimatedComponent(Pressable);
module_1662 = module_1662_mod;
let closure_12 = module_1662.createAnimatedComponent(components_Button_Button.Button);
let closure_13 = { duration: 200 };
let createStyles = createStyles_mod;
let obj = { roundedCard: size, streamPreviewImage: { position: "absolute", width: "100%", height: "100%", opacity: 0.5 }, ownStreamTextContainer: obj2, ownStreamText: obj3 };
size = { position: "absolute", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", backgroundColor: nativeDefault.colors.VOICE_VIDEO_VIDEO_TILE_BACKGROUND };
createStyles = createStyles.createStyles;
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, borderRadius: nativeDefault.radii.sm, marginHorizontal: nativeDefault.space.PX_16 };
obj3 = { textAlign: "center", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_16 };
let closure_14 = createStyles(obj);
let closure_15 = { code: "(function VoicePanelStreamPreviewTsx1(){let[mode,withTiming,OPACITY_TIMING]=this.__closure;if(mode==null){return{opacity:1};}return{opacity:withTiming(mode.get()==='pip'?0:1,OPACITY_TIMING)};})" };
size = size_mod;
const result = size.fileFinishedImporting("modules/voice_panel/native/shared/VoicePanelStreamPreview.tsx");

export function VoicePanelStreamPreview(stream) {
  let Text;
  let View3;
  let closure_2;
  let disabled;
  let illustrated;
  let intl;
  let intl2;
  let items5;
  let layout;
  let obj11;
  let obj6;
  let obj7;
  let obj9;
  let onPress;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp22;
  let tmp30Result;
  stream = stream.stream;
  ({ disabled, illustrated } = stream);
  const mode = stream.mode;
  if (illustrated === undefined) {
    illustrated = false;
  }
  ({ onPress, layout } = stream);
  let previewUrl;
  dependencyMap = undefined;
  let tmp = closure_14();
  let tmp2 = previewUrl;
  let guildId;
  const tmp4 = previewUrl(14977);
  if (stream != null) {
    guildId = stream.guildId;
  }
  let channelId;
  if (stream != null) {
    channelId = stream.channelId;
  }
  let ownerId;
  if (stream != null) {
    ownerId = stream.ownerId;
  }
  const tmp4Result = tmp4(guildId, channelId, ownerId);
  previewUrl = tmp4Result.previewUrl;
  let obj = react;
  const isLoading = tmp4Result.isLoading;
  [, dependencyMap] = react.useState(null);
  const items = [previewUrl];
  const callback = obj.useCallback(() => {
    let tmp2 = previewUrl;
    const tmp = closure_2;
    if (previewUrl == null) {
      tmp2 = null;
    }
    return tmp(tmp2);
  }, items);
  let obj2 = stream(504);
  const items1 = [ApplicationStreamingStore, AuthenticationStore];
  const items2 = [stream];
  const stateFromStores = obj2.useStateFromStores(items1, () => {
    let tmp2 = null != stream && tmp.ownerId === AuthenticationStore.getId();
    if (tmp2) {
      const getStreamerActiveStreamMetadataForStream = ApplicationStreamingStore.getStreamerActiveStreamMetadataForStream;
      const obj = StreamKeyUtils;
      tmp2 = null == getStreamerActiveStreamMetadataForStream(obj.encodeStreamKey(tmp));
    }
    return tmp2;
  }, items2);
  const items3 = [closure_15, mode, , ];
  const useAnimatedStyle = stream(1662).useAnimatedStyle;
  stream(1662);
  items3[2] = stream(5951).withTiming;
  items3[3] = closure_13;
  let c0;
  let c1;
  let c2;
  [tmp15, tmp16, tmp17, tmp18] = items3;
  class VoicePanelStreamPreviewTsx1 {
    constructor() {
      let obj2;
      const obj = c0;
      if (null == c0) {
        obj2 = { opacity: 1 };
      } else {
        let num = 1;
        const tmp = c1;
        if ("pip" === obj.get()) {
          num = 0;
        }
        obj2 = { opacity: tmp(num, c2) };
      }
      return obj2;
    }
  }
  const items4 = [tmp16, tmp17, tmp18];
  VoicePanelStreamPreviewTsx1.__closure = items4;
  VoicePanelStreamPreviewTsx1.__workletHash = 4349610028794;
  VoicePanelStreamPreviewTsx1.__initData = tmp15;
  const obj3 = { layout, onPress, style: tmp.roundedCard, disabled: tmp22, accessible: false, children: items5 };
  tmp22 = disabled;
  const animatedStyle = useAnimatedStyle(VoicePanelStreamPreviewTsx1);
  const tmp20 = closure_10;
  const tmp21 = closure_11;
  if (!disabled) {
    tmp22 = stateFromStores;
  }
  let tmp23 = null;
  if (illustrated) {
    if (null == previewUrl) {
      tmp23 = null;
      if (!isLoading) {
        tmp23 = null;
        if (!stateFromStores) {
          const obj4 = { style: closure_5.absoluteFill, children: closure_9(stream(14970).ExperimentalJoinStreamAbstractUI, { width: "100%", height: "100%", resizeMode: "cover" }) };
          tmp23 = closure_9(closure_6, obj4);
        }
      }
    } else {
      tmp23 = null;
    }
  }
  items5 = [tmp23, , ];
  let tmp27 = null;
  if (null != previewUrl) {
    if (!illustrated) {
      const obj5 = { layout, style: tmp.streamPreviewImage, children: closure_9(tmp2(6121), obj6) };
      const View = tmp2(1662).View;
      obj6 = { source: obj7, style: closure_5.absoluteFill, resizeMode: "cover", onError: callback };
      obj7 = { uri: previewUrl };
      tmp27 = closure_9(View, obj5);
    } else {
      tmp27 = null;
    }
  }
  items5[1] = tmp27;
  const obj8 = { layout, children: closure_9(View3, obj9) };
  const View2 = tmp2(1662).View;
  obj9 = { style: animatedStyle, children: tmp30Result };
  View3 = tmp2(1662).View;
  if (stateFromStores) {
    const obj10 = { style: tmp.ownStreamTextContainer, children: closure_9(Text, obj11) };
    obj11 = { variant: "body-sm/semibold", color: "text-overlay-light", style: tmp.ownStreamText, children: intl2.string(stream(1114).t["ro/HN8"]) };
    Text = tmp12(5925).Text;
    intl2 = tmp12(1114).intl;
    tmp30Result = tmp30(closure_6, obj10);
  } else {
    const obj12 = { layout, disabled, text: intl.string(stream(1114).t["7Xq/nV"]), size: "sm", variant: "primary-overlay", onPress };
    intl = tmp12(1114).intl;
    tmp30Result = tmp30(closure_12, obj12);
  }
  items5[2] = closure_9(View2, obj8);
  return tmp20(tmp21, obj3);
}
