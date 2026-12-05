// Module ID: 15641
// Function ID: 15642
// Name: isOnMetaQuest
// Dependencies: [7871, 2]
// Exports: default

// Module 15641 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7871 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
