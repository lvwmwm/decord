// Module ID: 13582
// Function ID: 13583
// Name: GuildBoostingMarketingUtils
// Dependencies: [1390, 9763, 13583, 10883, 13585, 13587, 9761, 8615, 13588, 9827, 7221, 10701, 2]
// Exports: getIconForPerk

// Module 13582 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import StageIcon from "StageIcon" /* 7221 */;
import ShieldUserIcon from "ShieldUserIcon" /* 8615 */;
import UploadIcon from "UploadIcon" /* 9761 */;
import ReactionIcon from "ReactionIcon" /* 9763 */;
import StarIcon from "StarIcon" /* 9827 */;
import StickerIcon from "StickerIcon" /* 10701 */;
import GifIcon from "GifIcon" /* 10883 */;
import SoundboardIcon from "SoundboardIcon" /* 13583 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13585 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13587 */;
import ImagesIcon from "ImagesIcon" /* 13588 */;
import size from "module_2" /* 2 */;

const PerkIcons = PremiumConstants.PerkIcons;
const result = size.fileFinishedImporting("modules/guild_boosting/native/GuildBoostingMarketingUtils.tsx");

export function getIconForPerk(perkIcon) {
  if (PerkIcons.EMOJI === perkIcon) {
    return ReactionIcon.ReactionIcon;
  } else if (PerkIcons.SOUNDBOARD === perkIcon) {
    return SoundboardIcon.SoundboardIcon;
  } else if (PerkIcons.ANIMATED === perkIcon) {
    return GifIcon.GifIcon;
  } else if (PerkIcons.AUDIO === perkIcon) {
    return HeadphonesIcon.HeadphonesIcon;
  } else if (PerkIcons.STREAM === perkIcon) {
    return ScreenArrowIcon.ScreenArrowIcon;
  } else if (PerkIcons.UPLOAD === perkIcon) {
    return UploadIcon.UploadIcon;
  } else if (PerkIcons.CUSTOM_ROLE_ICON === perkIcon) {
    return ShieldUserIcon.ShieldUserIcon;
  } else if (PerkIcons.CUSTOMIZATION === perkIcon) {
    return ImagesIcon.ImagesIcon;
  } else if (PerkIcons.VANITY === perkIcon) {
    return StarIcon.StarIcon;
  } else if (PerkIcons.STAGE_VIDEO === perkIcon) {
    return StageIcon.StageIcon;
  } else if (PerkIcons.STICKER === perkIcon) {
    return StickerIcon.StickerIcon;
  } else {
    return ReactionIcon.ReactionIcon;
  }
}
