// Module ID: 13524
// Function ID: 13525
// Name: GuildBoostingMarketingUtils
// Dependencies: [1390, 9705, 13525, 10825, 13527, 13529, 9703, 8558, 13530, 9769, 7164, 10643, 2]
// Exports: getIconForPerk

// Module 13524 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import StageIcon from "StageIcon" /* 7164 */;
import ShieldUserIcon from "ShieldUserIcon" /* 8558 */;
import UploadIcon from "UploadIcon" /* 9703 */;
import ReactionIcon from "ReactionIcon" /* 9705 */;
import StarIcon from "StarIcon" /* 9769 */;
import StickerIcon from "StickerIcon" /* 10643 */;
import GifIcon from "GifIcon" /* 10825 */;
import SoundboardIcon from "SoundboardIcon" /* 13525 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13527 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13529 */;
import ImagesIcon from "ImagesIcon" /* 13530 */;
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
