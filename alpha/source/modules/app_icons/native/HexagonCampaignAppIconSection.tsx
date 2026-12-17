// Module ID: 17858
// Function ID: 17859
// Name: HexagonCampaignAppIconSection
// Dependencies: [19, 17, 5340, 21, 5315, 575, 5344, 16725, 6194, 5341, 5376, 1114, 4838, 5837, 5329, 5846, 16846, 5375, 16839, 16840, 17674, 6787, 7035, 16842, 2]
// Exports: default

// Module 17858 (HexagonCampaignAppIconSection)
import nativeDefault from "native" /* 575 */;
import AppIconTypes from "AppIconTypes" /* 5341 */;
import Text_Text from "Text/Text" /* 5846 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5340 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp2;
let unpackModuleId;
const openHexagonCampaignLearnMore = tmp2(16842);
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
({ HEXAGON_CAMPAIGN_NON_PREMIUM_CUTOFF_AT_MS: metroRequire, HEXAGON_CAMPAIGN_PREMIUM_CUTOFF_AT_MS: metroImportDefault, HexagonCampaignPerk: metroImportAll, HexagonCampaignPerkAvailability: c9 } = HexagonCampaignConstants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { section: obj2, header: obj3, row: obj4, icon: obj5, label: { flex: 1 }, legal: obj6, learnMoreLinkUnderline: { textDecorationLine: "underline" } };
obj2 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_16, paddingBottom: 0 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_12, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_16, borderWidth: 1, borderBottomWidth: 0, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderTopLeftRadius: nativeDefault.radii.lg, borderTopRightRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj5 = { borderRadius: nativeDefault.radii.md };
obj6 = { paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderBottomLeftRadius: nativeDefault.radii.lg, borderBottomRightRadius: nativeDefault.radii.lg };
let closure_12 = createStyles(obj);
const result = size.fileFinishedImporting("modules/app_icons/native/HexagonCampaignAppIconSection.tsx");

export default function HexagonCampaignAppIconSection(isPending) {
  let Text2;
  let closure_1;
  let intl2;
  let intl3;
  let items;
  let items1;
  let items2;
  let items3;
  let obj16;
  let obj17;
  let obj9;
  let tmp15Result2;
  let tmp17;
  let flag = isPending.isPending;
  const currentAppIcon = isPending.currentAppIcon;
  if (flag === undefined) {
    flag = false;
  }
  const onSelect = isPending.onSelect;
  let alwaysShowLinkDecorations;
  let tmp = closure_12();
  importDefault = tmp;
  let tmp2 = onSelect;
  let obj = onSelect(alwaysShowLinkDecorations[6]);
  const hexagonCampaignPerkAvailability = obj.useHexagonCampaignPerkAvailability(constants.APP_ICON, "HexagonCampaignAppIconSection");
  const useTrackHexagonCampaignContentViewed = onSelect(alwaysShowLinkDecorations[7]).useTrackHexagonCampaignContentViewed;
  onSelect(alwaysShowLinkDecorations[7]);
  const trackHexagonCampaignContentViewed = useTrackHexagonCampaignContentViewed(onSelect(alwaysShowLinkDecorations[8]).QuestContent.APP_ICON_SETTINGS, onSelect(alwaysShowLinkDecorations[7]).HexagonCampaignContentSurface.APP_ICON_PICKER, true);
  const tmp8 = currentAppIcon === onSelect(alwaysShowLinkDecorations[9]).LimitedTimeAppIconIds.HEXAGON;
  const obj2 = onSelect(alwaysShowLinkDecorations[10]);
  const radioA11yNative = obj2.useRadioA11yNative({ selected: tmp8, busy: flag });
  const intl = onSelect(alwaysShowLinkDecorations[11]).intl;
  const stringResult = intl.string(require("module_4838").JC4Pii);
  const obj3 = onSelect(alwaysShowLinkDecorations[13]);
  const token = obj3.useToken(require("native").colors.WHITE);
  alwaysShowLinkDecorations = react.useContext(onSelect(alwaysShowLinkDecorations[14]).AccessibilityPreferencesContext).alwaysShowLinkDecorations;
  const obj4 = { style: tmp.section, children: items1 };
  const obj5 = { style: tmp.header, children: items };
  const obj6 = { variant: "body-sm/semibold", color: "text-subtle", children: intl2.string(require("module_4838")["2UCcmW"]) };
  let Text = onSelect(alwaysShowLinkDecorations[15]).Text;
  intl2 = onSelect(alwaysShowLinkDecorations[11]).intl;
  items = [closure_10(Text, obj6), ];
  let tmp15Result = hexagonCampaignPerkAvailability !== constants2.LOCKED;
  const tmp4 = constants;
  if (tmp15Result) {
    const obj7 = { perk: tmp4.APP_ICON };
    tmp15Result = tmp15(tmp10(tmp3[16]), obj7);
  }
  items[1] = tmp15Result;
  items1 = [closure_11(closure_5, obj5), ];
  const obj8 = { theme: tmp2(alwaysShowLinkDecorations[18]).ThemeTypes.DARK, children: closure_11(tmp17, obj9) };
  const ThemeContextProvider = tmp2(tmp3[17]).ThemeContextProvider;
  obj9 = {
    onPress() {
      return onSelect(AppIconTypes.LimitedTimeAppIconIds.HEXAGON);
    },
    style: tmp.row,
    accessibilityLabel: stringResult,
    children: items2
  };
  const merged = Object.assign(radioA11yNative);
  items2 = [closure_10(require("HexagonCampaignPromoGradient"), { angle: 164 }), , , ];
  const obj10 = { id: tmp2(alwaysShowLinkDecorations[9]).LimitedTimeAppIconIds.HEXAGON, size: 48, style: tmp.icon };
  const tmp10Result = require("AppIcon");
  items2[1] = closure_10(tmp10Result, obj10);
  const obj11 = { variant: "body-md/semibold", color: "text-strong", style: tmp.label, children: stringResult };
  items2[2] = closure_10(tmp2(alwaysShowLinkDecorations[15]).Text, obj11);
  tmp17 = closure_4;
  if (flag) {
    const obj12 = { size: "small", color: token };
    tmp15Result2 = tmp15(tmp2(tmp3[21]).ActivityIndicator, obj12);
  } else {
    const obj13 = { selected: tmp8 };
    tmp15Result2 = tmp15(tmp2(tmp3[22]).FormRadio, obj13);
  }
  const obj14 = { children: items3 };
  items2[3] = tmp15Result2;
  items3 = [closure_10(ThemeContextProvider, obj8), ];
  const obj15 = { style: tmp.legal, children: closure_10(Text2, obj16) };
  obj16 = { variant: "body-xs/medium", color: "text-muted", children: intl3.format(require("module_4838").y2YmJv, obj17) };
  Text2 = tmp2(tmp3[15]).Text;
  intl3 = tmp2(tmp3[11]).intl;
  obj17 = {
    nonPremiumEndDate,
    premiumEndDate,
    learnMoreHook(children, arg1) {
      let prop;
      const Text = Text_Text.Text;
      const tmp = authStore;
      if (alwaysShowLinkDecorations) {
        prop = closure_1.learnMoreLinkUnderline;
      }
      const obj = { variant: "body-xs/medium", color: "text-link", style: prop, accessibilityRole: "link", onPress: openHexagonCampaignLearnMore.openHexagonCampaignLearnMore, children };
      return tmp(Text, obj, arg1);
    }
  };
  items3[1] = closure_10(closure_5, obj15);
  items1[1] = closure_11(closure_5, obj14);
  return closure_11(closure_5, obj4);
};
