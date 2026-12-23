// Module ID: 9242
// Function ID: 9243
// Name: getNitroMessagePrefetchKey
// Dependencies: [1383, 9243, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9242 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9243);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
