// Module ID: 15921
// Function ID: 15922
// Name: isOnMetaQuest
// Dependencies: [8008, 2]
// Exports: default

// Module 15921 (isOnMetaQuest)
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
