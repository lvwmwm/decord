// Module ID: 20664
// Function ID: 20665
// Name: openStageAudienceSheet
// Dependencies: [6243, 5835, 14917, 2128, 2]
// Exports: default

// Module 20664 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6243 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14917, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
