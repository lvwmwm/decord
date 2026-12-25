// Module ID: 16286
// Function ID: 16287
// Name: isOnMetaQuest
// Dependencies: [8112, 2]
// Exports: default

// Module 16286 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8112 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
