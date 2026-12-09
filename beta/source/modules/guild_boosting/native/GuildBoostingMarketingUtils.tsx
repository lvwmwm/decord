// Module ID: 13443
// Function ID: 13444
// Name: GuildBoostingMarketingUtils
// Dependencies: [1391, 9454, 13444, 11123, 13446, 13448, 10068, 9161, 13449, 9818, 6767, 10871, 2]
// Exports: getIconForPerk

// Module 13443 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import StageIcon from "StageIcon" /* 6767 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9161 */;
import ReactionIcon from "ReactionIcon" /* 9454 */;
import StarIcon from "StarIcon" /* 9818 */;
import UploadIcon from "UploadIcon" /* 10068 */;
import StickerIcon from "StickerIcon" /* 10871 */;
import GifIcon from "GifIcon" /* 11123 */;
import SoundboardIcon from "SoundboardIcon" /* 13444 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13446 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13448 */;
import ImagesIcon from "ImagesIcon" /* 13449 */;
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
