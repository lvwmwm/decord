// Module ID: 15710
// Function ID: 15711
// Name: isOnMetaQuest
// Dependencies: [7876, 2]
// Exports: default

// Module 15710 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7876 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
