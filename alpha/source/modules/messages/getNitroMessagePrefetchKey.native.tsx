// Module ID: 9244
// Function ID: 9245
// Name: getNitroMessagePrefetchKey
// Dependencies: [1383, 9245, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9244 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9245);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
