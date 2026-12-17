// Module ID: 20423
// Function ID: 20424
// Name: openStageAudienceSheet
// Dependencies: [6162, 5755, 14557, 2127, 2]
// Exports: default

// Module 20423 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6162 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14557, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
