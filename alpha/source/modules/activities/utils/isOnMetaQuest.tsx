// Module ID: 15919
// Function ID: 15920
// Name: isOnMetaQuest
// Dependencies: [8008, 2]
// Exports: default

// Module 15919 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8008 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
