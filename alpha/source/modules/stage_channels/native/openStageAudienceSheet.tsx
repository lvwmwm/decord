// Module ID: 20389
// Function ID: 20390
// Name: openStageAudienceSheet
// Dependencies: [6147, 5740, 14520, 2126, 2]
// Exports: default

// Module 20389 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6147 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14520, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
