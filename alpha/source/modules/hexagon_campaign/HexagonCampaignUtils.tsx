// Module ID: 5272
// Function ID: 5273
// Name: HexagonCampaignUtils
// Dependencies: [5269, 1088, 2114, 5270, 1400, 1399, 1395, 1402, 2]
// Exports: getHexagonCampaignPerkAvailability, getHexagonCampaignPerkCutoffMs, getHexagonCampaignRestoredDisplayNameStyles, hasHexagonCampaignDisplayNameFont, isEnrolledInHexagonCampaign, isHexagonCampaignAppIcon, isHexagonCampaignClientThemePreset, isHexagonCampaignDisplayNameStyle, isHexagonCampaignOver, isHexagonCampaignPerkExpired, isHexagonCampaignPerkPremiumOnly, isWithinHexagonCampaignExpiringSoonWindow

// Module 5272 (HexagonCampaignUtils)
import DurationsDefault from "Durations" /* 1088 */;
import PerksStateUtils from "PerksStateUtils" /* 1395 */;
import DisplayNameFont from "DisplayNameFont" /* 1399 */;
import DisplayNameEffect from "DisplayNameEffect" /* 1400 */;
import PremiumTypeUtils from "PremiumTypeUtils" /* 2114 */;
import AppIconTypes from "AppIconTypes" /* 5270 */;
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5269 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp;
const user = tmp(1402);
({ HEXAGON_CAMPAIGN_CLIENT_THEME_PRESET_IDS: c2, HEXAGON_CAMPAIGN_DISPLAY_NAME_FONT: c3, HEXAGON_CAMPAIGN_NON_PREMIUM_CUTOFF_AT_MS: closure_4, HEXAGON_CAMPAIGN_PERK_MINIMUM_PREMIUM_TYPE: hasOwnProperty, HEXAGON_CAMPAIGN_PERK_TO_PERK: metroRequire, HEXAGON_CAMPAIGN_PREMIUM_CUTOFF_AT_MS: metroImportDefault, HexagonCampaignPerkAvailability: metroImportAll } = HexagonCampaignConstants);
let closure_9 = 3 * DurationsDefault.Millis.DAY;
const result = size.fileFinishedImporting("modules/hexagon_campaign/HexagonCampaignUtils.tsx");

export function getHexagonCampaignPerkCutoffMs(item, premiumType) {
  if (null != premiumType) {
    let tmp5;
    const obj = PremiumTypeUtils;
    if (obj.isPremiumAtLeast(premiumType, hasOwnProperty[item])) {
      tmp5 = metroImportDefault;
    }
    return tmp5;
  }
  tmp5 = React3;
}
export function isHexagonCampaignOver() {
  let timestamp = arg0;
  if (arg0 === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  return timestamp >= metroImportDefault;
}
export function isHexagonCampaignPerkExpired(CLIENT_THEME, premiumType, arg2) {
  let timestamp = arg2;
  if (arg2 === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  if (null != premiumType) {
    let tmp7;
    const obj = PremiumTypeUtils;
    if (obj.isPremiumAtLeast(premiumType, hasOwnProperty[CLIENT_THEME])) {
      tmp7 = metroImportDefault;
    }
    return timestamp >= tmp7;
  }
  tmp7 = React3;
}
export function isWithinHexagonCampaignExpiringSoonWindow(item, arg1) {
  let timestamp = arg1;
  if (arg1 === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  return timestamp >= item - closure_9 && timestamp < item;
}
export function isHexagonCampaignClientThemePreset(id) {
  const hasItem = null != id && set.has(id);
  return hasItem;
}
export function isHexagonCampaignPerkPremiumOnly(APP_ICON) {
  let timestamp = arg1;
  if (arg1 === undefined) {
    const _Date = Date;
    timestamp = Date.now();
  }
  if (timestamp === undefined) {
    const _Date2 = Date;
    timestamp = Date.now();
  }
  return timestamp >= React3;
}
export function isHexagonCampaignAppIcon(id) {
  return id === AppIconTypes.LimitedTimeAppIconIds.HEXAGON;
}
export function hasHexagonCampaignDisplayNameFont(displayNameStyles) {
  let fontId;
  if (displayNameStyles != null) {
    fontId = displayNameStyles.fontId;
  }
  return fontId === _false;
}
export function isHexagonCampaignDisplayNameStyle(displayNameStyles) {
  let tmp2 = displayNameStyles.fontId === _false;
  const colors = displayNameStyles.colors;
  if (tmp2) {
    tmp2 = tmp === DisplayNameEffect.DisplayNameEffect.SOLID;
  }
  if (tmp2) {
    tmp2 = 0 === colors.length;
  }
  return tmp2;
}
export function getHexagonCampaignRestoredDisplayNameStyles(canUsePremiumProfileCustomization) {
  let currentDisplayNameStyles;
  let fontId;
  let previousDisplayNameStyles;
  ({ currentDisplayNameStyles, previousDisplayNameStyles } = canUsePremiumProfileCustomization);
  if (canUsePremiumProfileCustomization.canUsePremiumProfileCustomization) {
    if (null != currentDisplayNameStyles) {
      const obj = { fontId };
      const merged = Object.assign(currentDisplayNameStyles);
      fontId = undefined;
      if (previousDisplayNameStyles != null) {
        fontId = previousDisplayNameStyles.fontId;
      }
      if (fontId == null) {
        fontId = DisplayNameFont.DisplayNameFont.DEFAULT;
      }
      const tmp5 = require;
      if (obj.fontId === DisplayNameFont.DisplayNameFont.DEFAULT) {
        let tmp7;
        if (obj.effectId === tmp5(1400).DisplayNameEffect.SOLID) {
          tmp7 = null;
        }
        return tmp7;
      }
      tmp7 = obj;
    }
  }
  return null;
}
export function getHexagonCampaignPerkAvailability(arg0) {
  let isCampaignEnabled;
  let now;
  let perk;
  let premiumType;
  ({ premiumType, now } = arg0);
  ({ perk, isCampaignEnabled } = arg0);
  if (now === undefined) {
    const _Date = Date;
    now = Date.now();
  }
  if (isCampaignEnabled) {
    let HIDDEN;
    let timestamp = now;
    if (now === undefined) {
      const _Date2 = Date;
      timestamp = Date.now();
    }
    let tmp5 = metroImportDefault;
    if (timestamp < metroImportDefault) {
      if (now === undefined) {
        const _Date3 = Date;
        now = Date.now();
      }
      if (null == premiumType) {
        tmp5 = React3;
      } else {
        PremiumTypeUtils;
      }
      if (now >= tmp5) {
        HIDDEN = metroImportAll.LOCKED;
      } else {
        HIDDEN = metroImportAll.SELECTABLE;
      }
    }
    return HIDDEN;
  }
  HIDDEN = metroImportAll.HIDDEN;
}
export function isEnrolledInHexagonCampaign(currentUser, CLIENT_THEME) {
  let perks;
  const getPerkSource = PerksStateUtils.getPerkSource;
  PerksStateUtils;
  if (currentUser != null) {
    perks = currentUser.perks;
  }
  const perkSource = getPerkSource(perks, metroRequire[CLIENT_THEME]);
  const hasItem = null != perkSource && perkSource.includes(user.PerkSource.SOURCE_HEXAGON_CAMPAIGN);
  return hasItem;
}
