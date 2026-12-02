// Module ID: 13581
// Function ID: 13582
// Name: GuildBoostingMarketingUtils
// Dependencies: [1390, 9762, 13582, 10882, 13584, 13586, 9760, 8615, 13587, 9826, 7221, 10700, 2]
// Exports: getIconForPerk

// Module 13581 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import StageIcon from "StageIcon" /* 7221 */;
import ShieldUserIcon from "ShieldUserIcon" /* 8615 */;
import UploadIcon from "UploadIcon" /* 9760 */;
import ReactionIcon from "ReactionIcon" /* 9762 */;
import StarIcon from "StarIcon" /* 9826 */;
import StickerIcon from "StickerIcon" /* 10700 */;
import GifIcon from "GifIcon" /* 10882 */;
import SoundboardIcon from "SoundboardIcon" /* 13582 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13584 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13586 */;
import ImagesIcon from "ImagesIcon" /* 13587 */;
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
