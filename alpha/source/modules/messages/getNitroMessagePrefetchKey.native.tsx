// Module ID: 9000
// Function ID: 9001
// Name: getNitroMessagePrefetchKey
// Dependencies: [1381, 9001, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9000 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9001);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
