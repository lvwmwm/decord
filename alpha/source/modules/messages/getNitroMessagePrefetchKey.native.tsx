// Module ID: 9156
// Function ID: 9157
// Name: getNitroMessagePrefetchKey
// Dependencies: [1382, 9157, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9156 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9157);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
