// Module ID: 20048
// Function ID: 20049
// Name: openStageAudienceSheet
// Dependencies: [6023, 5617, 14321, 2124, 2]
// Exports: default

// Module 20048 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6023 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14321, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
