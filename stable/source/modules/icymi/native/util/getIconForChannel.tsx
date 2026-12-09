// Module ID: 18417
// Function ID: 18418
// Name: getIconForChannel
// Dependencies: [1071, 7218, 7225, 7221, 7204, 7212, 7211, 2]
// Exports: getIconForChannel

// Module 18417 (getIconForChannel)
import Constants from "Constants" /* 1071 */;
import TextIcon from "TextIcon" /* 7204 */;
import ImageIcon from "ImageIcon" /* 7211 */;
import ForumIcon from "ForumIcon" /* 7212 */;
import AnnouncementsIcon from "AnnouncementsIcon" /* 7218 */;
import StageIcon from "StageIcon" /* 7221 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 7225 */;
import size from "module_2" /* 2 */;

const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/icymi/native/util/getIconForChannel.tsx");

export function getIconForChannel(stateFromStores) {
  const type = stateFromStores.type;
  if (ChannelTypes.GUILD_ANNOUNCEMENT === type) {
    return AnnouncementsIcon.AnnouncementsIcon;
  } else if (ChannelTypes.GUILD_VOICE === type) {
    return VoiceNormalIcon.VoiceNormalIcon;
  } else if (ChannelTypes.GUILD_STAGE_VOICE === type) {
    return StageIcon.StageIcon;
  } else if (ChannelTypes.GUILD_TEXT === type) {
    return TextIcon.TextIcon;
  } else if (ChannelTypes.GUILD_FORUM === type) {
    return ForumIcon.ForumIcon;
  } else if (ChannelTypes.GUILD_MEDIA === type) {
    return ImageIcon.ImageIcon;
  } else {
    return TextIcon.TextIcon;
  }
}
