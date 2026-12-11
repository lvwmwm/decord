// Module ID: 15798
// Function ID: 15799
// Name: isOnMetaQuest
// Dependencies: [7931, 2]
// Exports: default

// Module 15798 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7931 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
