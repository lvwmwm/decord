// Module ID: 16430
// Function ID: 16431
// Name: isOnMetaQuest
// Dependencies: [8110, 2]
// Exports: default

// Module 16430 (isOnMetaQuest)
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
