// Module ID: 15825
// Function ID: 15826
// Name: isOnMetaQuest
// Dependencies: [7936, 2]
// Exports: default

// Module 15825 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7936 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
