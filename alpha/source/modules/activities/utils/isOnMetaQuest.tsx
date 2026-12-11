// Module ID: 15781
// Function ID: 15782
// Name: isOnMetaQuest
// Dependencies: [7926, 2]
// Exports: default

// Module 15781 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7926 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
