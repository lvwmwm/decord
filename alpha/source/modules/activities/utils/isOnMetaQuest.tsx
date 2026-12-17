// Module ID: 15959
// Function ID: 15960
// Name: isOnMetaQuest
// Dependencies: [8024, 2]
// Exports: default

// Module 15959 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8024 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
