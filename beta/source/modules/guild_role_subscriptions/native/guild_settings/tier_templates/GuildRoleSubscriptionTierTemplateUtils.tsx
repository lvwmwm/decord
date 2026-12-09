// Module ID: 20782
// Function ID: 20783
// Name: GuildRoleSubscriptionTierTemplateUtils
// Dependencies: [1092, 6748, 6768, 6766, 6756, 6755, 6763, 2]
// Exports: getPrivateChannelIconComponent

// Module 20782 (GuildRoleSubscriptionTierTemplateUtils)
import ChannelTypes from "ChannelTypes" /* 1092 */;
import TextLockIcon from "TextLockIcon" /* 6748 */;
import ImageLockIcon from "ImageLockIcon" /* 6755 */;
import ForumLockIcon from "ForumLockIcon" /* 6756 */;
import AnnouncementsLockIcon from "AnnouncementsLockIcon" /* 6763 */;
import StageLockIcon from "StageLockIcon" /* 6766 */;
import VoiceLockIcon from "VoiceLockIcon" /* 6768 */;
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
