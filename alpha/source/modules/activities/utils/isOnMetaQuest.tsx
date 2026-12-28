// Module ID: 16294
// Function ID: 16295
// Name: isOnMetaQuest
// Dependencies: [8113, 2]
// Exports: default

// Module 16294 (isOnMetaQuest)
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
