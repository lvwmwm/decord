// Module ID: 20165
// Function ID: 20166
// Name: openStageAudienceSheet
// Dependencies: [6074, 5668, 14397, 2125, 2]
// Exports: default

// Module 20165 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6074 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14397, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
