// Module ID: 16149
// Function ID: 16150
// Name: isOnMetaQuest
// Dependencies: [8010, 2]
// Exports: default

// Module 16149 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8010 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
