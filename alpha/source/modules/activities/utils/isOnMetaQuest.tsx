// Module ID: 16344
// Function ID: 16345
// Name: isOnMetaQuest
// Dependencies: [8113, 2]
// Exports: default

// Module 16344 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
