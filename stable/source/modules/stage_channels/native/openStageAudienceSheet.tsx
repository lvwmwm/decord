// Module ID: 19666
// Function ID: 19667
// Name: openStageAudienceSheet
// Dependencies: [6858, 5315, 10382, 2121, 2]
// Exports: default

// Module 19666 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6858 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(10382, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
