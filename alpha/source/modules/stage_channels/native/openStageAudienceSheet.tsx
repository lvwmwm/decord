// Module ID: 20591
// Function ID: 20592
// Name: openStageAudienceSheet
// Dependencies: [6240, 5832, 14820, 2128, 2]
// Exports: default

// Module 20591 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6240 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14820, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
