// Module ID: 20502
// Function ID: 20503
// Name: useSpeakerTooltips
// Dependencies: [32, 19, 20500, 12115, 5245, 21, 20503, 20468, 12076, 12116, 1662, 1715, 9916, 20484, 1114, 5234, 20505, 11984, 2]
// Exports: default

// Module 20502 (useSpeakerTooltips)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5245 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 12115 */;
import VoicePanelConsoleFacepile from "VoicePanelConsoleFacepile" /* 20505 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConsoleVoiceUpsellStore from "ConsoleVoiceUpsellStore" /* 20500 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_6, importDefault;

let hasOwnProperty;
let metroRequire;
let tmp;
const dismissible_content = tmp(5234);
let _slicedToArray = _slicedToArray_mod;
({ setVoiceUpsellDismissed: hasOwnProperty, useConsoleVoiceUpsellStore: metroRequire } = ConsoleVoiceUpsellStore);
const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
const jsx = Fragment.jsx;
let closure_10 = { code: "(function useSpeakerTooltipsTsx1(){let[controlsSpecs]=this.__closure;return controlsSpecs.get().mode;})" };
let closure_11 = { code: "(function useSpeakerTooltipsTsx2(currentControlsMode,previous){let[scheduleOnRN,setIsShowingControls,workletVoicePanelControlsModesFloatingDefault]=this.__closure;if(currentControlsMode===previous)return;scheduleOnRN(setIsShowingControls,currentControlsMode===workletVoicePanelControlsModesFloatingDefault);})" };
const result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useSpeakerTooltips.tsx");

export default function useSpeakerTooltips(targetRef, arg1) {
  let closure_0;
  let closure_1;
  let closure_3;
  let first;
  let memo1;
  let tmp10;
  let tmp11;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let voiceUpsellDismissed;
  const f123869 = () => {
    const obj = memo2;
    if (memo2.visible) {
      obj.onDismiss();
    }
  };
  const f123870 = () => {
    const tmp = closure_1;
    if (!tmp) {
      callback1();
    }
  };
  let tmp = arg1;
  _require = arg1;
  let tmp3 = voiceUpsellDismissed;
  const tmp4 = require("useConsoleConnectedAccountForVoiceUpsell")();
  const tmp2 = importDefault;
  importDefault = tmp4;
  voiceUpsellDismissed = closure_6().voiceUpsellDismissed;
  let tmp5 = require("useChannelFloatingCTAContent")(undefined);
  _slicedToArray = tmp5;
  let obj = require("VoicePanelUtils");
  let obj2 = first;
  const isVoicePanelFullscreen = obj.useIsVoicePanelFullscreen();
  const controlsSpecs = first.useContext(require("VoicePanelStateContext")).controlsSpecs;
  [tmp10, tmp11] = first.useState(true);
  const FLOATING_DEFAULT = memo1.FLOATING_DEFAULT;
  _slicedToArray(first.useState(true), 2);
  const items = [closure_10, controlsSpecs];
  [tmp13, tmp14] = items;
  function useSpeakerTooltipsTsx1() {
    return _undefined.get().mode;
  }
  const items1 = [tmp14];
  useSpeakerTooltipsTsx1.__closure = items1;
  useSpeakerTooltipsTsx1.__workletHash = 14111641987858;
  useSpeakerTooltipsTsx1.__initData = tmp13;
  const items2 = [closure_11, , , ];
  const useAnimatedReaction = require("module_1662").useAnimatedReaction;
  require("module_1662");
  items2[1] = require("module_1715").scheduleOnRN;
  items2[2] = tmp11;
  items2[3] = FLOATING_DEFAULT;
  let c0;
  let c1;
  let c2;
  [tmp15, tmp16, tmp17, tmp18] = items2;
  function useSpeakerTooltipsTsx2(arg0, arg1) {
    if (arg0 !== arg1) {
      _undefined(c1, arg0 === c2);
    }
  }
  const items3 = [tmp16, tmp17, tmp18];
  useSpeakerTooltipsTsx2.__closure = items3;
  useSpeakerTooltipsTsx2.__workletHash = 7481704050863;
  useSpeakerTooltipsTsx2.__initData = tmp15;
  const animatedReaction = useAnimatedReaction(useSpeakerTooltipsTsx1, useSpeakerTooltipsTsx2);
  const tmp8 = _slicedToArray;
  if (tmp) {
    tmp = isVoicePanelFullscreen;
  }
  if (tmp) {
    tmp = tmp10;
  }
  _require = tmp;
  const items4 = [tmp, tmp5];
  const memo = obj2.useMemo(() => closure_0 ? closure_3 : [], items4);
  const tmp6Result = require("useSelectedDismissibleContent");
  const tmp8Result = tmp8(tmp6Result.useSelectedDismissibleContent(memo), 2);
  first = tmp8Result[0];
  let closure_5 = tmp23;
  const tmp24 = tmp2(tmp3[13])();
  closure_6 = tmp24;
  const items5 = [tmp, tmp8Result[1], first];
  memo1 = obj2.useMemo(() => {
    let constants;
    let intl;
    let intl2;
    let tmp3;
    const obj = {
      position: "bottom",
      title: intl.string(intl3.t.O2WA4u),
      description: intl2.string(intl3.t.fr5bJy),
      visible: tmp3,
      renderImgComponent() {
        return closure_1_9(closure_1_1(voiceUpsellDismissed[16]), {});
      },
      withBlurBackground: true,
      onDismiss() {
        return closure_1_5(constants.UNKNOWN);
      }
    };
    intl = intl3.intl;
    intl2 = intl3.intl;
    tmp3 = closure_0;
    if (tmp3) {
      tmp3 = first === dismissible_content.DismissibleContent.DONUT_MOBILE_NUX;
    }
    return obj;
  }, items5);
  const items6 = [tmp4, tmp, voiceUpsellDismissed, memo1.visible];
  const memo2 = obj2.useMemo(() => {
    let icon;
    let str2;
    let consoleInfo = null;
    if (null != closure_1) {
      const obj = VoicePanelConsoleFacepile;
      consoleInfo = obj.getConsoleInfo(tmp);
    }
    let str;
    const tmp5 = closure_0 && !voiceUpsellDismissed && null != consoleInfo && !memo1.visible;
    if (consoleInfo != null) {
      str = consoleInfo.connectLabel;
    }
    if (str == null) {
      str = "";
    }
    const obj2 = {
      position: "bottom",
      title: str,
      description: str2,
      visible: tmp5,
      imgSource: icon,
      withBlurBackground: true,
      onDismiss() {
        closure_1_5(true);
      }
    };
    str2 = undefined;
    if (consoleInfo != null) {
      str2 = consoleInfo.connectSublabel;
    }
    if (str2 == null) {
      str2 = "";
    }
    icon = undefined;
    if (consoleInfo != null) {
      icon = consoleInfo.icon;
    }
    return obj2;
  }, items6);
  let closure_8 = tmp27;
  const items7 = [memo1.visible || memo2.visible, tmp24];
  const effect = obj2.useEffect(() => {
    if (closure_8) {
      closure_6.lock(VoicePanelControlsModes.FLOATING_DEFAULT);
    } else {
      closure_6.unlock();
    }
  }, items7);
  const items8 = [memo1];
  const callback = obj2.useCallback(f123869, items8);
  const items9 = [tmp, callback];
  const effect1 = obj2.useEffect(f123870, items9);
  const tmp6Result3 = require("useCoachmark");
  const coachmark = tmp6Result3.useCoachmark(targetRef, memo1);
  importDefault = tmp;
  const items10 = [memo2];
  const callback1 = obj2.useCallback(f123869, items10);
  const items11 = [tmp, callback1];
  const effect2 = obj2.useEffect(f123870, items11);
  const tmp6Result4 = require("useCoachmark");
  const coachmark1 = tmp6Result4.useCoachmark(targetRef, memo2);
};
