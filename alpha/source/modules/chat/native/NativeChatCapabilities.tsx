// Module ID: 8674
// Function ID: 8675
// Name: NativeChatCapabilities
// Dependencies: [17, 1381, 8675, 2]
// Exports: nativeChatSupportsAudioEmbeds, nativeChatSupportsUserProfileEmbed

// Module 8674 (NativeChatCapabilities)
import react_native from "react-native" /* 17 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import react_nativeDefault from "react-native" /* 8675 */;
import size from "module_2" /* 2 */;

let closure_3, closure_4;

const NativeModules = react_native.NativeModules;
const result = size.fileFinishedImporting("modules/chat/native/NativeChatCapabilities.tsx");

export function nativeChatSupportsAudioEmbeds() {
  let tmp = closure_3;
  if (null == closure_3) {
    let tmp4;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      const getConstants = react_nativeDefault.getConstants;
      let supportsAudioEmbeds;
      react_nativeDefault;
      if (getConstants != null) {
        const constants = getConstants();
        if (constants != null) {
          supportsAudioEmbeds = constants.supportsAudioEmbeds;
        }
      }
      tmp4 = true === supportsAudioEmbeds;
    } else {
      const DCDChatManager = NativeModules.DCDChatManager;
      let supportsAudioEmbeds1;
      if (DCDChatManager != null) {
        supportsAudioEmbeds1 = DCDChatManager.supportsAudioEmbeds;
      }
      tmp4 = true === supportsAudioEmbeds1;
    }
    closure_3 = tmp4;
    tmp = tmp4;
  }
  return tmp;
}
export function nativeChatSupportsUserProfileEmbed() {
  let tmp = closure_4;
  if (null == closure_4) {
    let tmp4;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      const getConstants = react_nativeDefault.getConstants;
      let prop;
      react_nativeDefault;
      if (getConstants != null) {
        const constants = getConstants();
        if (constants != null) {
          prop = constants.supportsUserProfileEmbed;
        }
      }
      tmp4 = true === prop;
    } else {
      const DCDChatManager = NativeModules.DCDChatManager;
      let prop1;
      if (DCDChatManager != null) {
        prop1 = DCDChatManager.supportsUserProfileEmbed;
      }
      tmp4 = true === prop1;
    }
    closure_4 = tmp4;
    tmp = tmp4;
  }
  return tmp;
}
