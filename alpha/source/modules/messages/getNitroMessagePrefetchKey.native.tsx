// Module ID: 9246
// Function ID: 9247
// Name: getNitroMessagePrefetchKey
// Dependencies: [1383, 9247, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9246 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9247);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
