// Module ID: 20153
// Function ID: 20154
// Name: openStageAudienceSheet
// Dependencies: [5985, 5581, 14147, 2123, 2]
// Exports: default

// Module 20153 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import StageChannelsConstants from "StageChannelsConstants" /* 5985 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14147, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
