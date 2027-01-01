// Module ID: 20677
// Function ID: 20678
// Name: openStageAudienceSheet
// Dependencies: [6243, 5835, 15011, 2128, 2]
// Exports: default

// Module 20677 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6243 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(15011, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
