// Module ID: 13558
// Function ID: 13559
// Name: GuildBoostingMarketingUtils
// Dependencies: [1391, 9528, 13559, 11219, 13561, 13563, 10140, 9235, 13564, 9891, 6822, 10965, 2]
// Exports: getIconForPerk

// Module 13558 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import StageIcon from "StageIcon" /* 6822 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9235 */;
import ReactionIcon from "ReactionIcon" /* 9528 */;
import StarIcon from "StarIcon" /* 9891 */;
import UploadIcon from "UploadIcon" /* 10140 */;
import StickerIcon from "StickerIcon" /* 10965 */;
import GifIcon from "GifIcon" /* 11219 */;
import SoundboardIcon from "SoundboardIcon" /* 13559 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13561 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13563 */;
import ImagesIcon from "ImagesIcon" /* 13564 */;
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
