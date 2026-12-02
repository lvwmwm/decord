// Module ID: 9025
// Function ID: 9026
// Name: getNitroMessagePrefetchKey
// Dependencies: [1380, 9026, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9025 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1380 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9026);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
