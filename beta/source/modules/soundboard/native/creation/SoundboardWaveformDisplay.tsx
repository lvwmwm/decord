// Module ID: 20113
// Function ID: 20114
// Name: SoundboardWaveformDisplay
// Dependencies: [32, 19, 17, 13026, 21, 5101, 13713, 575, 206, 13280, 2]
// Exports: default

// Module 20113 (SoundboardWaveformDisplay)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 13026 */;
import downsampleWaveformDefault from "downsampleWaveform" /* 13280 */;
import VoiceMessageChat from "VoiceMessageChat" /* 13713 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5101 */;
import size from "module_2" /* 2 */;

let obj2;
let react = react_mod;
const View = react_native.View;
const WAVEFORM_WAVE_MAX_VALUE = VoiceMessageConstants.WAVEFORM_WAVE_MAX_VALUE;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { container: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, bar: obj2, barActive: { backgroundColor: nativeDefault.colors.MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND }, barTrimmedOut: { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED } };
obj2 = { width: VoiceMessageChat.WAVE_WIDTH, borderRadius: VoiceMessageChat.WAVE_WIDTH / 2 };
createStyles = createStyles.createStyles;
({ backgroundColor: nativeDefault.colors.MOBILE_VOICE_MESSAGE_RECORDING_WAVEFORM_BAR_BACKGROUND });
({ backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED });
let closure_8 = createStyles(obj);
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardWaveformDisplay.tsx");

export default function SoundboardWaveformDisplay(waveform) {
  let bar;
  let items1;
  waveform = waveform.waveform;
  const height = waveform.height;
  let num = waveform.trimStartRatio;
  if (num === undefined) {
    num = 0;
  }
  let num2 = waveform.trimEndRatio;
  if (num2 === undefined) {
    num2 = 1;
  }
  const tmp = closure_8();
  react = tmp;
  const tmp2 = num2(react.useState(0), 2);
  const first = tmp2[0];
  let closure_6 = tmp2[1];
  let items = [waveform, first];
  const callback = react.useCallback((nativeEvent) => {
    const sum = nativeEvent.nativeEvent.layout.width + VoiceMessageChat.WAVE_PADDING;
    closure_6(max(0, floor(sum / (VoiceMessageChat.WAVE_WIDTH + VoiceMessageChat.WAVE_PADDING))));
  }, []);
  const memo = react.useMemo(function() {
    function decodeWaveform(waveform) {
      if (null == waveform) {
        return [];
      } else {
        try {
          const _Array = Array;
          const obj = height(num[8]);
          return from(obj.toByteArray(waveform));
        } catch (err) {
          return [];
        }
      }
    }
    if (0 === first) {
      return [];
    } else {
      let fillResult;
      const arr = decodeWaveform(waveform);
      if (0 === arr.length) {
        let _Array = Array;
        const self = this;
        const self2 = this;
        const array = new Array(tmp);
        fillResult = array.fill(0);
      } else {
        fillResult = arr;
        if (arr.length > first) {
          fillResult = downsampleWaveformDefault(arr, tmp);
        }
      }
      return fillResult;
    }
  }, items);
  let obj = {
    style: items1,
    onLayout: callback,
    children: memo.map((item, index) => {
      let max;
      let result;
      num = 0;
      if (memo.length > 1) {
        num = index / (memo.length - 1);
      }
      const items = [bar.bar, , ];
      if (num >= num) {
        let barTrimmedOut;
        if (num <= num2) {
          barTrimmedOut = tmp3.barActive;
        }
        const obj = { style: items };
        items[1] = barTrimmedOut;
        const _Math = Math;
        const obj2 = { height: max(VoiceMessageChat.WAVE_MIN_HEIGHT, Math.min(1, result * VoiceMessageChat.WAVEFORM_SCALE_FACTOR) * height) };
        max = Math.max;
        const _Math2 = Math;
        result = item / WAVEFORM_WAVE_MAX_VALUE;
        items[2] = obj2;
        return tmp(tmp2, obj, index);
      }
      barTrimmedOut = tmp3.barTrimmedOut;
    })
  };
  items1 = [tmp.container, { height }];
  return memo(first, obj);
};
