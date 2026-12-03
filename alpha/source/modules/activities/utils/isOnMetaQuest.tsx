// Module ID: 15500
// Function ID: 15501
// Name: isOnMetaQuest
// Dependencies: [7836, 2]
// Exports: default

// Module 15500 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7836 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
