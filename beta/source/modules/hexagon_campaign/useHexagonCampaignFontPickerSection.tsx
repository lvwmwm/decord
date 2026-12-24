// Module ID: 17954
// Function ID: 17955
// Name: useHexagonCampaignFontPickerSection
// Dependencies: [19, 5421, 1401, 17951, 5425, 17026, 6272, 2]
// Exports: useHexagonCampaignFontPickerSection

// Module 17954 (useHexagonCampaignFontPickerSection)
import DisplayNameStylesConstants from "DisplayNameStylesConstants" /* 1401 */;
import react from "react" /* 19 */;
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5421 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
({ HEXAGON_CAMPAIGN_DISPLAY_NAME_FONT: c3, HexagonCampaignPerk: closure_4, HexagonCampaignPerkAvailability: hasOwnProperty } = HexagonCampaignConstants);
const HEXAGON_CAMPAIGN_FONTS = DisplayNameStylesConstants.HEXAGON_CAMPAIGN_FONTS;
const result = size.fileFinishedImporting("modules/hexagon_campaign/useHexagonCampaignFontPickerSection.tsx");

export function useHexagonCampaignFontPickerSection(DisplayNameStylesFontPickerSheet, isTryItOut) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.includeLockedInTryItOut;
  if (flag === undefined) {
    flag = false;
  }
  let visibleFontOrder;
  const obj2 = visibleFontOrder(17951);
  visibleFontOrder = obj2.useVisibleFontOrder({ includeCampaignFonts: true });
  const obj4 = visibleFontOrder(5425);
  const hexagonCampaignPerkAvailability = obj4.useHexagonCampaignPerkAvailability(constants.DISPLAY_NAME_STYLE, DisplayNameStylesFontPickerSheet);
  let hasItem = hexagonCampaignPerkAvailability === constants2.SELECTABLE;
  if (!hasItem) {
    if (flag) {
      flag = isTryItOut;
    }
    if (flag) {
      flag = hexagonCampaignPerkAvailability === tmp4.LOCKED;
    }
    hasItem = flag;
  }
  if (hasItem) {
    hasItem = visibleFontOrder.includes(closure_3);
  }
  const useTrackHexagonCampaignContentViewed = visibleFontOrder(17026).useTrackHexagonCampaignContentViewed;
  visibleFontOrder(17026);
  const DISPLAY_NAME_STYLES_SETTINGS = tmp(6272).QuestContent.DISPLAY_NAME_STYLES_SETTINGS;
  let tmp8 = hasItem;
  const FONT_PICKER = tmp(17026).HexagonCampaignContentSurface.FONT_PICKER;
  if (hasItem) {
    tmp8 = !isTryItOut;
  }
  const trackHexagonCampaignContentViewed = useTrackHexagonCampaignContentViewed(DISPLAY_NAME_STYLES_SETTINGS, FONT_PICKER, tmp8);
  const items = [visibleFontOrder];
  const obj3 = { visibleFontOrder, gridFontOrder: react.useMemo(() => visibleFontOrder.filter((item) => !closure_1_6.includes(item)), items), showCampaignSection: hasItem };
  return obj3;
}
