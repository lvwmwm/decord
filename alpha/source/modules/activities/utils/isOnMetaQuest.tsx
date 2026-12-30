// Module ID: 16407
// Function ID: 16408
// Name: isOnMetaQuest
// Dependencies: [8110, 2]
// Exports: default

// Module 16407 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8110 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
