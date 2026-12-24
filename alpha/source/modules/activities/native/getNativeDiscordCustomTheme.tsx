// Module ID: 16946
// Function ID: 16947
// Name: getNativeDiscordCustomTheme
// Dependencies: [5399, 5422, 575, 16462, 1244, 5537, 5405, 5395, 2]
// Exports: default

// Module 16946 (getNativeDiscordCustomTheme)
import native from "native" /* 575 */;
import MobileThemesUtils from "MobileThemesUtils" /* 16462 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import size from "module_2" /* 2 */;

const nativeDefault = native;

let tmp;
const ClientThemesTypes = tmp(1244);
const ColorUtils = tmp(5395);
const shared = tmp(5405);
const client_themes_ClientThemesUtils = tmp(5537);
const values = Object.values(nativeDefault.colors);
const found = values.filter((item) => {
  const SemanticColor = native.SemanticColor;
  const internal = nativeDefault.internal;
  return "gradient" in SemanticColor[internal.getSemanticColorName(internal, item)];
});
let closure_5 = found.map((token) => {
  let formatted;
  const obj = { token, property: "--" + formatted.replaceAll("_", "-") };
  const internal = nativeDefault.internal;
  const str = internal.getSemanticColorName(token);
  formatted = str.toLowerCase();
  return obj;
});
const result = size.fileFinishedImporting("modules/activities/native/getNativeDiscordCustomTheme.tsx");

export default function getNativeDiscordCustomTheme() {
  let b;
  let g;
  let property;
  let token;
  const tmp = require;
  const obj = MobileThemesUtils;
  let gradientPreset = obj.getCustomBackgroundGradient();
  if (gradientPreset == null) {
    gradientPreset = ClientThemesBackgroundStore.gradientPreset;
  }
  if (null == gradientPreset) {
    return null;
  } else {
    const tmp29 = gradientPreset.type === ClientThemesTypes.ClientThemeType.CUSTOM_BACKGROUND_GRADIENT;
    const tmpResult = client_themes_ClientThemesUtils;
    const gradientHexColors = tmpResult.getGradientHexColors(gradientPreset);
    if (tmp29) {
      let gradientColorStops = gradientPreset.customThemeSettings.gradientColorStops;
    } else {
      const colors = gradientPreset.colors;
      gradientColorStops = colors.map((stop) => stop.stop);
    }
    const mapped = gradientHexColors.map((item, index) => {
      let combined = item;
      if (gradientColorStops.length === gradientHexColors.length) {
        const _HermesInternal = HermesInternal;
        combined = "" + item + " " + tmp[index] + "%";
      }
      return combined;
    });
    if (1 === mapped.length) {
      mapped.push(mapped[0]);
    }
    const tmpResult6 = client_themes_ClientThemesUtils;
    const gradientAngle = tmpResult6.getGradientAngle(gradientPreset);
    let _HermesInternal = HermesInternal;
    let combined = "linear-gradient(" + gradientAngle + "deg, " + mapped.join(", ") + ")";
    const tmpResult7 = shared;
    const isThemeDarkResult = tmpResult7.isThemeDark(gradientPreset.theme);
    const hexToRgb = ColorUtils.hexToRgb;
    ColorUtils;
    const OverlayColors = client_themes_ClientThemesUtils.OverlayColors;
    const hexToRgbResult = hexToRgb(isThemeDarkResult ? OverlayColors.DARK : OverlayColors.LIGHT);
    const r = hexToRgbResult.r;
    ({ g, b } = hexToRgbResult);
    const _HermesInternal2 = HermesInternal;
    const tmpResult9 = client_themes_ClientThemesUtils;
    const combined1 = "rgb(" + r + " " + g + " " + b + " / " + 1 - tmpResult9.getGradientShare(gradientPreset, gradientPreset.theme) + ")";
    let str13 = "light";
    const getGradientThemeMetadata = client_themes_ClientThemesUtils.getGradientThemeMetadata;
    client_themes_ClientThemesUtils;
    if (isThemeDarkResult) {
      str13 = "dark";
    }
    ({ saturation: obj5.saturation, contrast: obj5.contrast } = AccessibilityStore);
    const obj2 = { gradient: getGradientThemeMetadata(str13, gradientPreset), saturation: null, contrast: null };
    const obj3 = { "--custom-theme-background": combined, "--custom-theme-primary-color": gradientHexColors[0], "--custom-theme-secondary-color": gradientHexColors[gradientHexColors.length - 1], "--background-gradient-chat": "linear-gradient(" + combined1 + ", " + combined1 + ") fixed 0 0 / cover, " + combined + " fixed 0 0 / cover" };
    const _HermesInternal3 = HermesInternal;
    for (const item10103 of closure_5) {
      ({ property, token } = item10103);
      let internal = nativeDefault.internal;
      obj3[property] = internal.resolveSemanticColor(gradientPreset.theme, token, obj2);
      continue;
    }
    return { classNames: tmp29 ? ["custom-theme-background", "custom-client-theme"] : ["custom-theme-background"], variables: obj3 };
  }
};
