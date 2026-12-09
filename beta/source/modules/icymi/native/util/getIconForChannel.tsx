// Module ID: 18798
// Function ID: 18799
// Name: getIconForChannel
// Dependencies: [1071, 6764, 6771, 6767, 6750, 6758, 6757, 2]
// Exports: getIconForChannel

// Module 18798 (getIconForChannel)
import Constants from "Constants" /* 1071 */;
import TextIcon from "TextIcon" /* 6750 */;
import ImageIcon from "ImageIcon" /* 6757 */;
import ForumIcon from "ForumIcon" /* 6758 */;
import AnnouncementsIcon from "AnnouncementsIcon" /* 6764 */;
import StageIcon from "StageIcon" /* 6767 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6771 */;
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
