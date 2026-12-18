// Module ID: 20507
// Function ID: 20508
// Name: openStageAudienceSheet
// Dependencies: [6172, 5764, 14588, 2127, 2]
// Exports: default

// Module 20507 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6172 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14588, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
