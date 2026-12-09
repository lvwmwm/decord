// Module ID: 15739
// Function ID: 15740
// Name: isOnMetaQuest
// Dependencies: [7890, 2]
// Exports: default

// Module 15739 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7890 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
