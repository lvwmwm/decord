// Module ID: 20117
// Function ID: 20118
// Name: openStageAudienceSheet
// Dependencies: [6040, 5634, 14353, 2125, 2]
// Exports: default

// Module 20117 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6040 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14353, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
