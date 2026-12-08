// Module ID: 20061
// Function ID: 20062
// Name: openStageAudienceSheet
// Dependencies: [6026, 5620, 14329, 2124, 2]
// Exports: default

// Module 20061 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6026 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14329, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
