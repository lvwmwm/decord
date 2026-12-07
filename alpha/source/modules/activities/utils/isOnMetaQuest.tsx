// Module ID: 15697
// Function ID: 15698
// Name: isOnMetaQuest
// Dependencies: [7872, 2]
// Exports: default

// Module 15697 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7872 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
