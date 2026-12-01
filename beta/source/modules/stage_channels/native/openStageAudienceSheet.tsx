// Module ID: 19610
// Function ID: 19611
// Name: openStageAudienceSheet
// Dependencies: [6801, 5258, 10324, 2121, 2]
// Exports: default

// Module 19610 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6801 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(10324, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
