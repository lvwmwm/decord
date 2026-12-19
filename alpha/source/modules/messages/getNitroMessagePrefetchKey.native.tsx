// Module ID: 9128
// Function ID: 9129
// Name: getNitroMessagePrefetchKey
// Dependencies: [1382, 9129, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9128 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9129);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
