// Module ID: 8975
// Function ID: 8976
// Name: getNitroMessagePrefetchKey
// Dependencies: [1381, 8976, 2]
// Exports: getNitroMessagePrefetchKey

// Module 8975 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let tmp;
const NitroFetchExperiment = tmp(8976);
const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const tmpResult = NitroFetchExperiment;
    return tmpResult.getMessagePrefetchKey(channelId);
  }
}
