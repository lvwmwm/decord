// Module ID: 20222
// Function ID: 20223
// Name: openStageAudienceSheet
// Dependencies: [6049, 5645, 14212, 2124, 2]
// Exports: default

// Module 20222 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6049 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14212, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
