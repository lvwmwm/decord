// Module ID: 19997
// Function ID: 19998
// Name: openStageAudienceSheet
// Dependencies: [6022, 5616, 14277, 2124, 2]
// Exports: default

// Module 19997 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6022 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14277, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
