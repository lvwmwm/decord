// Module ID: 14983
// Function ID: 14984
// Name: isGuildSpaceEmbeddedActivity
// Dependencies: [5067, 5066, 7901, 5139, 1092, 2]
// Exports: default

// Module 14983 (isGuildSpaceEmbeddedActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5139 */;
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7901 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5066 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGuildSpaceEmbeddedActivity.tsx");

export default function isGuildSpaceEmbeddedActivity(platform) {
  if (platform.platform === ActivityGamePlatforms.ActivityGamePlatforms.EMBEDDED) {
    if (null != platform.application_id) {
      const selfEmbeddedActivities = EmbeddedActivitiesStore.getSelfEmbeddedActivities();
      const value = selfEmbeddedActivities.get(platform.application_id);
      let _location;
      const getEmbeddedActivityLocationChannelId = embeddedActivityLocationUtils.getEmbeddedActivityLocationChannelId;
      embeddedActivityLocationUtils;
      if (value != null) {
        _location = value.location;
      }
      const embeddedActivityLocationChannelId = getEmbeddedActivityLocationChannelId(_location);
      let tmp5 = null != embeddedActivityLocationChannelId;
      if (tmp5) {
        const basicChannel = ChannelStore.getBasicChannel(embeddedActivityLocationChannelId);
        let type;
        if (basicChannel != null) {
          type = basicChannel.type;
        }
        tmp5 = type === tmp(1092).ChannelTypes.GUILD_SPACE;
      }
      return tmp5;
    }
  }
  return false;
};
