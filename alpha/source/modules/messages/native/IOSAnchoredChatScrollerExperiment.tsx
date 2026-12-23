// Module ID: 10030
// Function ID: 10031
// Name: IOSAnchoredChatScrollerExperiment
// Dependencies: [1456, 1383, 10031, 2]
// Exports: isIOSAnchoredChatScrollerEnabled, shouldUseIOSAnchoredChatScroller

// Module 10030 (IOSAnchoredChatScrollerExperiment)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import react_nativeDefault from "react-native" /* 10031 */;
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let isIOSResult;

let obj2;
let obj = { name: "2026-09-ios-anchored-chat-scroller", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/native/IOSAnchoredChatScrollerExperiment.tsx");

export function shouldUseIOSAnchoredChatScroller(location) {
  const obj = { location: location.location };
  return config.getConfig(obj).enabled;
}
export function isIOSAnchoredChatScrollerEnabled() {
  let tmp = isIOSResult;
  if (isIOSResult == null) {
    const obj = PlatformUtils;
    isIOSResult = obj.isIOS();
    if (isIOSResult) {
      const obj2 = react_nativeDefault;
      let prop;
      if (obj2 != null) {
        prop = obj2.getConstants().isAnchoredChatScrollerEnabled;
      }
      isIOSResult = true === prop;
    }
    tmp = isIOSResult;
  }
  return tmp;
}
