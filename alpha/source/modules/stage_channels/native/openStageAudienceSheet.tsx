// Module ID: 20609
// Function ID: 20610
// Name: openStageAudienceSheet
// Dependencies: [6242, 5834, 14832, 2128, 2]
// Exports: default

// Module 20609 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6242 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14832, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
