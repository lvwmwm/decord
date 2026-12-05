// Module ID: 15571
// Function ID: 15572
// Name: isOnMetaQuest
// Dependencies: [7902, 2]
// Exports: default

// Module 15571 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7902 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
