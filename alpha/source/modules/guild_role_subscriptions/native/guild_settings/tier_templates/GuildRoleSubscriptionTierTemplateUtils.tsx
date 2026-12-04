// Module ID: 20963
// Function ID: 20964
// Name: GuildRoleSubscriptionTierTemplateUtils
// Dependencies: [1092, 6770, 6790, 6788, 6778, 6777, 6785, 2]
// Exports: getPrivateChannelIconComponent

// Module 20963 (GuildRoleSubscriptionTierTemplateUtils)
import ChannelTypes from "ChannelTypes" /* 1092 */;
import TextLockIcon from "TextLockIcon" /* 6770 */;
import ImageLockIcon from "ImageLockIcon" /* 6777 */;
import ForumLockIcon from "ForumLockIcon" /* 6778 */;
import AnnouncementsLockIcon from "AnnouncementsLockIcon" /* 6785 */;
import StageLockIcon from "StageLockIcon" /* 6788 */;
import VoiceLockIcon from "VoiceLockIcon" /* 6790 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/guild_settings/tier_templates/GuildRoleSubscriptionTierTemplateUtils.tsx");

export function getPrivateChannelIconComponent(type) {
  if (ChannelTypes.ChannelTypes.GUILD_TEXT === type) {
    return TextLockIcon.TextLockIcon;
  } else if (ChannelTypes.ChannelTypes.GUILD_VOICE === type) {
    return VoiceLockIcon.VoiceLockIcon;
  } else if (ChannelTypes.ChannelTypes.GUILD_STAGE_VOICE === type) {
    return StageLockIcon.StageLockIcon;
  } else if (ChannelTypes.ChannelTypes.GUILD_FORUM === type) {
    return ForumLockIcon.ForumLockIcon;
  } else if (ChannelTypes.ChannelTypes.GUILD_MEDIA === type) {
    return ImageLockIcon.ImageLockIcon;
  } else if (ChannelTypes.ChannelTypes.GUILD_ANNOUNCEMENT === type) {
    return AnnouncementsLockIcon.AnnouncementsLockIcon;
  } else {
    return TextLockIcon.TextLockIcon;
  }
}
