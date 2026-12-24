// Module ID: 17896
// Function ID: 17897
// Name: HexagonCampaignPreviousPerkValues
// Dependencies: [5422, 1241, 1194, 1196, 5423, 1243, 1197, 16462, 1244, 5426, 17038, 2]
// Exports: getHexagonCampaignClientThemeItem, saveHexagonCampaignPreviousClientTheme

// Module 17896 (HexagonCampaignPreviousPerkValues)
import ThemeConstants from "ThemeConstants" /* 1197 */;
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5423 */;
import HexagonCampaignUtils from "HexagonCampaignUtils" /* 5426 */;
import MobileThemesUtils from "MobileThemesUtils" /* 16462 */;
import HexagonActionCreators from "HexagonActionCreators" /* 17038 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import ClientThemesConstants from "ClientThemesConstants" /* 1243 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportAll;
let metroImportDefault;
let closure_6 = HexagonCampaignConstants.DEFAULT_HEXAGON_CAMPAIGN_CLIENT_THEME;
({ BACKGROUND_GRADIENT_PRESETS_MAP: metroImportDefault, REFRESH_STANDARD_BACKGROUND_THEMES: metroImportAll } = ClientThemesConstants);
const SystemThemeState = ThemeConstants.SystemThemeState;
let result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignPreviousPerkValues.tsx");

export function getHexagonCampaignClientThemeItem(clientTheme) {
  let found;
  let theme;
  _require = clientTheme;
  if (null != clientTheme.backgroundGradientPresetId) {
    if (null != closure_7[clientTheme.backgroundGradientPresetId]) {
      return closure_7[clientTheme.backgroundGradientPresetId];
    }
  }
  if (null != clientTheme.customThemeSettings) {
    const obj = { type: require("ClientThemesTypes").ClientThemeType.CUSTOM_BACKGROUND_GRADIENT, theme: null, customThemeSettings: null };
    ({ theme: obj.theme, customThemeSettings: obj.customThemeSettings } = clientTheme);
    found = obj;
  } else {
    found = closure_8.find((theme) => theme.theme === clientTheme.theme);
    if (found == null) {
      found = arr.find((theme) => theme.theme === theme.theme);
    }
    if (found == null) {
      found = arr[0];
    }
  }
  return found;
}
export function saveHexagonCampaignPreviousClientTheme() {
  const gradientPreset = ClientThemesBackgroundStore.gradientPreset;
  let id;
  const isHexagonCampaignClientThemePreset = HexagonCampaignUtils.isHexagonCampaignClientThemePreset;
  HexagonCampaignUtils;
  const tmp4 = ClientThemesBackgroundStore;
  if (gradientPreset != null) {
    id = gradientPreset.id;
  }
  if (!isHexagonCampaignClientThemePreset(id)) {
    let obj;
    const gradientPreset2 = tmp4.gradientPreset;
    const saveHexagonCampaignPreviousPerkValues = HexagonActionCreators.saveHexagonCampaignPreviousPerkValues;
    HexagonActionCreators;
    if (null != gradientPreset2) {
      const obj4 = { theme: null, backgroundGradientPresetId: null };
      ({ theme: obj3.theme, id: obj3.backgroundGradientPresetId } = gradientPreset2);
      obj = obj4;
    } else {
      const tmpResult2 = MobileThemesUtils;
      const customBackgroundGradient = tmpResult2.getCustomBackgroundGradient();
      if (null != customBackgroundGradient) {
        if (CustomThemeMobileStore.hasCustomTheme()) {
          const obj5 = { theme: null, customThemeSettings: null };
          ({ theme: obj2.theme, customThemeSettings: obj2.customThemeSettings } = customBackgroundGradient);
          obj = obj5;
        }
      }
      if (UnsyncedUserSettingsStore.useSystemTheme === SystemThemeState.ON) {
        obj = { theme: "system" };
      } else {
        obj = { theme: ThemeStore.theme };
      }
    }
    const obj8 = { clientTheme: obj };
    const result = saveHexagonCampaignPreviousPerkValues(obj8);
  }
}
