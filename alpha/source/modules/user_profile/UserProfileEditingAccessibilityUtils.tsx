// Module ID: 16586
// Function ID: 16587
// Name: UserProfileEditingAccessibilityUtils
// Dependencies: [1113, 16587, 10465, 3375, 7359, 2]
// Exports: getAvatarAccessibleValue, getAvatarDecorationAccessibleValue, getBannerAccessibleValue, getDisplayNameStyleAccessibleValue, getNameplateAccessibleValue, getPerServerFallbackA11yHint, getProfileEffectAccessibleValue

// Module 16586 (UserProfileEditingAccessibilityUtils)
import intl5 from "intl" /* 1113 */;
import ProfilePendingImageTypes from "ProfilePendingImageTypes" /* 7359 */;
import useDisplayNameStylesEffectConfigs from "useDisplayNameStylesEffectConfigs" /* 10465 */;
import getDisplayNameStylesFontNameDefault from "getDisplayNameStylesFontName" /* 16587 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/UserProfileEditingAccessibilityUtils.tsx");

export function getDisplayNameStyleAccessibleValue(displayNameStyles) {
  if (null == displayNameStyles) {
    const intl2 = intl5.intl;
    return intl2.string(intl5.t["3Xph0/"]);
  } else {
    const intl3 = intl5.intl;
    const stringResult = intl3.string(getDisplayNameStylesFontNameDefault(displayNameStyles.fontId));
    const intl4 = intl5.intl;
    const string = intl4.string;
    let OpWJ3f = useDisplayNameStylesEffectConfigs.DISPLAY_NAME_STYLES_EFFECT_NAMES[displayNameStyles.effectId];
    const tmp7 = importDefault;
    if (OpWJ3f == null) {
      OpWJ3f = tmp7(3375).OpWJ3f;
    }
    const colors = displayNameStyles.colors;
    const stringResult1 = string(OpWJ3f);
    const mapped = colors.map((item) => {
      const str = item.toString(16);
      return "#" + str.padStart(6, "0");
    });
    let str = ", ";
    const joined = mapped.join(", ");
    const intl = tmp5(1113).intl;
    const obj = { fontName: stringResult, effectName: stringResult1, colors: joined };
    return intl.formatToPlainString(intl5.t.Igwax6, obj);
  }
}
export function getBannerAccessibleValue(pendingBanner, currentProfileBanner) {
  let description;
  if (null !== pendingBanner) {
    if (undefined === pendingBanner) {
      return description;
    }
    if (undefined === pendingBanner) {
      const intl = intl5.intl;
      description = intl.string(intl5.t.keN7ib);
    } else {
      description = pendingBanner.description;
    }
  }
  const intl2 = intl5.intl;
  description = intl2.string(intl5.t["3Xph0/"]);
}
export function getAvatarAccessibleValue(avatarChange, avatar) {
  let description;
  if (null !== avatarChange) {
    if (undefined === avatarChange) {
      return description;
    }
    if (undefined === avatarChange) {
      const intl2 = intl5.intl;
      description = intl2.string(intl5.t["16GpW/"]);
    } else {
      if (avatarChange.assetOrigin === ProfilePendingImageTypes.AssetOriginTypes.ARCHIVED_ASSET) {
        description = avatarChange.originalAsset.description;
      } else {
        description = avatarChange.description;
      }
      if (description == null) {
        const intl = tmp2(1113).intl;
        description = intl.string(tmp2(1113).t.cqdtrR);
      }
    }
  }
  const intl3 = intl5.intl;
  description = intl3.string(intl5.t["3Xph0/"]);
}
export function getAvatarDecorationAccessibleValue(arg0) {
  let avatarDecorationPreview;
  let hasPendingSelection;
  let isPreviewingMainProfileFallback;
  let productName;
  ({ productName, isPreviewingMainProfileFallback } = arg0);
  ({ avatarDecorationPreview, hasPendingSelection } = arg0);
  if (isPreviewingMainProfileFallback === undefined) {
    isPreviewingMainProfileFallback = false;
  }
  if (null != avatarDecorationPreview) {
    if (!isPreviewingMainProfileFallback) {
      if (null == productName) {
        const intl = intl5.intl;
        const string = intl.string;
        const t = intl5.t;
        productName = string(hasPendingSelection ? t.SZPJG4 : t.K77yQe);
      }
    }
    return productName;
  }
  const intl2 = intl5.intl;
  productName = intl2.string(intl5.t["3Xph0/"]);
}
export function getNameplateAccessibleValue(arg0) {
  let hasPendingSelection;
  let isPreviewingMainProfileFallback;
  let nameplatePreview;
  let productName;
  ({ productName, isPreviewingMainProfileFallback } = arg0);
  ({ nameplatePreview, hasPendingSelection } = arg0);
  if (isPreviewingMainProfileFallback === undefined) {
    isPreviewingMainProfileFallback = false;
  }
  if (null != nameplatePreview) {
    if (!isPreviewingMainProfileFallback) {
      if (null == productName) {
        const intl = intl5.intl;
        const string = intl.string;
        const t = intl5.t;
        productName = string(hasPendingSelection ? t.mo1Huz : t.s9kNKK);
      }
    }
    return productName;
  }
  const intl2 = intl5.intl;
  productName = intl2.string(intl5.t["3Xph0/"]);
}
export function getProfileEffectAccessibleValue(arg0) {
  let hasPendingSelection;
  let isPreviewingMainProfileFallback;
  let productName;
  let profileEffectPreview;
  ({ productName, isPreviewingMainProfileFallback } = arg0);
  ({ profileEffectPreview, hasPendingSelection } = arg0);
  if (isPreviewingMainProfileFallback === undefined) {
    isPreviewingMainProfileFallback = false;
  }
  if (null != profileEffectPreview) {
    if (!isPreviewingMainProfileFallback) {
      if (null == productName) {
        const intl = intl5.intl;
        const string = intl.string;
        const t = intl5.t;
        productName = string(hasPendingSelection ? t["1M4m8w"] : t["+Du7ua"]);
      }
    }
    return productName;
  }
  const intl2 = intl5.intl;
  productName = intl2.string(intl5.t["3Xph0/"]);
}
export function getPerServerFallbackA11yHint(value) {
  const intl = intl5.intl;
  const obj = { value };
  return intl.formatToPlainString(intl5.t["7Q/ajl"], obj);
}
