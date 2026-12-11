// Module ID: 20196
// Function ID: 20197
// Name: openStageAudienceSheet
// Dependencies: [6077, 5671, 14414, 2125, 2]
// Exports: default

// Module 20196 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6077 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14414, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
