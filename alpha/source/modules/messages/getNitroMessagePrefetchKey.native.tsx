// Module ID: 9002
// Function ID: 9003
// Name: getNitroMessagePrefetchKey
// Dependencies: [1381, 9003, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9002 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9003);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
