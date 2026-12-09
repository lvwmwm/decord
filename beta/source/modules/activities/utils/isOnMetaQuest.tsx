// Module ID: 15698
// Function ID: 15699
// Name: isOnMetaQuest
// Dependencies: [7874, 2]
// Exports: default

// Module 15698 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7874 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
