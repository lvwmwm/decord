// Module ID: 9248
// Function ID: 9249
// Name: getNitroMessagePrefetchKey
// Dependencies: [1383, 9249, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9248 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9249);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
