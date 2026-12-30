// Module ID: 12158
// Function ID: 12159
// Name: useChannelSafeAreaHeightSharedValue
// Dependencies: [19, 1637, 5917, 575, 12159, 12169, 12220, 12250, 5994, 12251, 1662, 12252, 12168, 5937, 12253, 1635, 2]
// Exports: default, useChannelSafeAreaRestingHeight

// Module 12158 (useChannelSafeAreaHeightSharedValue)
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import useToken from "useToken" /* 5917 */;
import spring_spring from "spring/spring" /* 5937 */;
import VoicePanelDockLayout from "VoicePanelDockLayout" /* 12159 */;
import ConjureConnectedAppsDock from "ConjureConnectedAppsDock" /* 12169 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12253 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let set;

let closure_4 = { code: "(function useChannelSafeAreaHeightSharedValueAndroidTsx1(){let[dockHeightValue,connectedAppsInsetValue,chatInputSpaceBottom,keyboardOpenOrOpening,keyboardWillOpenSharedValue,keyboardOpenedHeight,insets,keyboardTypeSharedValue,workletKeyboardTypesSystem,customKeyboardSheetHeightSV]=this.__closure;const dockSpace=dockHeightValue.get();const connectedAppsSpace=connectedAppsInsetValue.get();function resolveBottom(bottom){return Math.max(bottom,chatInputSpaceBottom,dockSpace)+connectedAppsSpace;}if(keyboardOpenOrOpening.get()||keyboardWillOpenSharedValue.get()){const systemKeyboardHeight=keyboardOpenedHeight.get();if(systemKeyboardHeight<=0){return resolveBottom(insets.get().bottom);}return systemKeyboardHeight;}if(keyboardTypeSharedValue.get()===workletKeyboardTypesSystem){return resolveBottom(insets.get().bottom);}return customKeyboardSheetHeightSV.get();})" };
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/useChannelSafeAreaHeightSharedValue.android.tsx");

export default function useChannelSafeAreaHeightSharedValue() {
  let channelDockHeight;
  let connectedConjureAppsChatInset;
  let keyboardOpenOrOpening;
  let keyboardOpenedHeight;
  let sharedValue1;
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
  let tmp24;
  const tmp = connectedConjureAppsChatInset(sharedValue1[6])();
  ({ keyboardOpenOrOpening, keyboardOpenedHeight } = connectedConjureAppsChatInset(sharedValue1[7])());
  connectedConjureAppsChatInset(sharedValue1[7])();
  let obj = channelDockHeight(sharedValue1[8]);
  const keyboardTypeSharedValue = obj.useKeyboardTypeSharedValue();
  const obj2 = channelDockHeight(sharedValue1[8]);
  const keyboardWillOpenSharedValue = obj2.useKeyboardWillOpenSharedValue();
  const minimum = connectedConjureAppsChatInset(sharedValue1[9])().minimum;
  const obj3 = channelDockHeight(sharedValue1[10]);
  const sharedValue = obj3.useSharedValue(minimum);
  let result = sharedValue.set(minimum);
  const obj5 = channelDockHeight(sharedValue1[2]);
  const token = obj5.useToken(connectedConjureAppsChatInset(sharedValue1[3]).modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const obj6 = channelDockHeight(sharedValue1[4]);
  channelDockHeight = obj6.useChannelDockHeight();
  const obj7 = channelDockHeight(sharedValue1[5]);
  connectedConjureAppsChatInset = obj7.useConnectedConjureAppsChatInset();
  const obj8 = channelDockHeight(sharedValue1[10]);
  sharedValue1 = obj8.useSharedValue(channelDockHeight);
  const obj9 = channelDockHeight(sharedValue1[10]);
  const sharedValue2 = obj9.useSharedValue(connectedConjureAppsChatInset);
  const obj10 = channelDockHeight(sharedValue1[11]);
  const isChannelFullyOpen = obj10.getIsChannelFullyOpen(sharedValue2.useContext(connectedConjureAppsChatInset(sharedValue1[12])));
  const items = [channelDockHeight, sharedValue1, isChannelFullyOpen];
  const effect = sharedValue2.useEffect(() => {
    let withSpringResult;
    set = sharedValue1.set;
    if (isChannelFullyOpen) {
      const obj = spring_spring;
      withSpringResult = obj.withSpring(channelDockHeight, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG);
    } else {
      withSpringResult = channelDockHeight;
    }
    const result = set(withSpringResult);
  }, items);
  const items1 = [connectedConjureAppsChatInset, sharedValue2, isChannelFullyOpen];
  const effect1 = sharedValue2.useEffect(() => {
    let withSpringResult;
    set = sharedValue2.set;
    if (isChannelFullyOpen) {
      const obj = spring_spring;
      withSpringResult = obj.withSpring(connectedConjureAppsChatInset, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG);
    } else {
      withSpringResult = connectedConjureAppsChatInset;
    }
    const result = set(withSpringResult);
  }, items1);
  const SYSTEM = channelDockHeight(sharedValue1[15]).KeyboardTypes.SYSTEM;
  const items2 = [isChannelFullyOpen, sharedValue1, sharedValue2, token, keyboardOpenOrOpening, keyboardWillOpenSharedValue, keyboardOpenedHeight, tmp, keyboardTypeSharedValue, SYSTEM, sharedValue];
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
  [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items2;
  function useChannelSafeAreaHeightSharedValueAndroidTsx1() {
    const value = _undefined.get();
    const value3 = _undefined2.get();
    if (!_undefined3.get()) {
      if (!_undefined4.get()) {
        let sum;
        if (_undefined7.get() === c8) {
          const _Math = Math;
          sum = Math.max(_undefined6.get().bottom, c2, value) + value3;
        } else {
          sum = _undefined8.get();
        }
        return sum;
      }
    }
    let value4 = _undefined5.get();
    if (value4 <= 0) {
      const _Math2 = Math;
      value4 = Math.max(_undefined6.get().bottom, c2, value) + value3;
    }
    return value4;
  }
  const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__closure = items3;
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__workletHash = 16979102785717;
  useChannelSafeAreaHeightSharedValueAndroidTsx1.__initData = tmp14;
  const obj11 = channelDockHeight(sharedValue1[10]);
  return obj11.useDerivedValue(useChannelSafeAreaHeightSharedValueAndroidTsx1);
};
export function useChannelSafeAreaRestingHeight() {
  const bottom = useSafeAreaInsetsDefault().bottom;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const obj2 = VoicePanelDockLayout;
  const channelDockHeight = obj2.useChannelDockHeight();
  const obj3 = ConjureConnectedAppsDock;
  const connectedConjureAppsChatInset = obj3.useConnectedConjureAppsChatInset();
  return Math.max(bottom, token, channelDockHeight) + connectedConjureAppsChatInset;
}
