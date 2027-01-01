// Module ID: 13909
// Function ID: 13910
// Name: useVoiceMessageBottomInset
// Dependencies: [19, 7519, 6871, 1637, 12294, 12284, 1662, 5937, 12383, 2]
// Exports: default

// Module 13909 (useVoiceMessageBottomInset)
import spring_spring from "spring/spring" /* 5937 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12383 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let set;

let closure_4 = { code: "(function useVoiceMessageBottomInsetTsx1(){let[animatedInsetsBottom,animatedDockHeight]=this.__closure;return Math.max(animatedInsetsBottom.get(),animatedDockHeight.get());})" };
let result = size.fileFinishedImporting("modules/voice_messages/native/useVoiceMessageBottomInset.tsx");

export default function useVoiceMessageBottomInset() {
  let connectedConjureAppsDockHeight;
  let sharedValue;
  let tmp6;
  let tmp7;
  let tmp8;
  const insets = sharedValue(7519)({ includeCustomKeyboardHeight: true, includeKeyboardHeight: true }).insets;
  const tmp = sharedValue(6871)(insets.bottom);
  const bottom = sharedValue(1637)().bottom;
  const useConnectedConjureAppsDockHeight = connectedConjureAppsDockHeight(12294).useConnectedConjureAppsDockHeight;
  connectedConjureAppsDockHeight(12294);
  let obj = connectedConjureAppsDockHeight(12284);
  connectedConjureAppsDockHeight = useConnectedConjureAppsDockHeight(obj.useChannelDockHeight(), bottom);
  const obj2 = connectedConjureAppsDockHeight(1662);
  sharedValue = obj2.useSharedValue(connectedConjureAppsDockHeight);
  const items = [sharedValue, connectedConjureAppsDockHeight];
  const effect = react.useEffect(() => {
    set = sharedValue.set;
    const obj = spring_spring;
    const result = set(obj.withSpring(connectedConjureAppsDockHeight, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
  }, items);
  const items1 = [closure_4, tmp, sharedValue];
  let c0;
  let c1;
  [tmp6, tmp7, tmp8] = items1;
  function useVoiceMessageBottomInsetTsx1() {
    const value = _undefined.get();
    return max(value, _undefined2.get());
  }
  const items2 = [tmp7, tmp8];
  useVoiceMessageBottomInsetTsx1.__closure = items2;
  useVoiceMessageBottomInsetTsx1.__workletHash = 9835465598919;
  useVoiceMessageBottomInsetTsx1.__initData = tmp6;
  const obj3 = connectedConjureAppsDockHeight(1662);
  const obj4 = { bottomInset: obj3.useDerivedValue(useVoiceMessageBottomInsetTsx1), targetBottomInset: Math.max(insets.bottom, connectedConjureAppsDockHeight) };
  return obj4;
};
