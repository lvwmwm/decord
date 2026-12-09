// Module ID: 20046
// Function ID: 20047
// Name: openStageAudienceSheet
// Dependencies: [6025, 5619, 14323, 2124, 2]
// Exports: default

// Module 20046 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6025 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14323, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
