// Module ID: 9130
// Function ID: 9131
// Name: getNitroMessagePrefetchKey
// Dependencies: [1382, 9131, 2]
// Exports: getNitroMessagePrefetchKey

// Module 9130 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(9131);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
