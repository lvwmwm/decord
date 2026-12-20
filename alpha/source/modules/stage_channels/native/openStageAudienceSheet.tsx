// Module ID: 20466
// Function ID: 20467
// Name: openStageAudienceSheet
// Dependencies: [6144, 5736, 14658, 2127, 2]
// Exports: default

// Module 20466 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6144 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14658, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
