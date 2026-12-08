// Module ID: 16946
// Function ID: 16947
// Name: OrbWalletCards
// Dependencies: [32, 19, 17, 15609, 5035, 1391, 21, 5021, 7640, 5189, 575, 16947, 16948, 16949, 6805, 5711, 5725, 8045, 6887, 1113, 5702, 6871, 5738, 16941, 14730, 504, 16950, 9652, 7613, 16939, 2416, 16953, 13037, 8550, 2]
// Exports: OrbWalletPrimaryCard, useOrbWalletPrimaryCard

// Module 16946 (OrbWalletCards)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef2416 from "module_2416" /* 2416 */;
import dismissible_content from "dismissible_content" /* 5021 */;
import useToken from "useToken" /* 5702 */;
import Text_Text from "Text/Text" /* 5711 */;
import components_Button_Button from "components/Button/Button" /* 5725 */;
import Card_Card from "Card/Card" /* 6805 */;
import _modDef6871 from "module_6871" /* 6871 */;
import XSmallIcon2 from "XSmallIcon" /* 6887 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7613 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7640 */;
import IconButton2 from "IconButton" /* 8045 */;
import AssetRegistryDefault from "AssetRegistry" /* 8550 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13037 */;
import VirtualCurrencyAnalyticsUtil from "VirtualCurrencyAnalyticsUtil" /* 16939 */;
import OrbWalletUtils from "OrbWalletUtils" /* 16941 */;
import AssetRegistry from "AssetRegistry" /* 16948 */;
import AssetRegistry2 from "AssetRegistry" /* 16949 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import OrbChallengesStore from "OrbChallengesStore" /* 15609 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5035 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import "LocalSvg";
import LocalSvg from "LocalSvg" /* 16947 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj4;
let obj5;
let obj6;
let obj7;
function getPrimaryCardCandidates(orbBalance) {
  let hasNitroGatedOrbMultiplier;
  let obj;
  let userHasPremium;
  orbBalance = orbBalance.orbBalance;
  const items = [];
  ({ userHasPremium, hasNitroGatedOrbMultiplier } = orbBalance);
  if (orbBalance.isOrbsArcadeEnabled) {
    obj = { cardType: obj.ORBS_ARCADE, dismissibleContent: dismissible_content.DismissibleContent.ORB_WALLET_ORBS_ARCADE_CTA_CARD_MOBILE, ctaObject: AnalyticsLocationDefault.ORB_WALLET_ORBS_ARCADE_CTA };
    const push = items.push;
    push(obj);
  }
  if (userHasPremium) {
    const tmp12 = null != orbBalance && orbBalance >= 2800;
    if (tmp12) {
      const push3 = items.push;
      obj2 = { cardType: obj.SHOP_ORBS, dismissibleContent: dismissible_content.DismissibleContent.ORB_WALLET_SHOP_CTA_CARD_MOBILE, ctaObject: AnalyticsLocationDefault.ORB_WALLET_SHOP_CTA };
      push3(obj2);
    }
  } else if (hasNitroGatedOrbMultiplier) {
    const push2 = items.push;
    const obj3 = { cardType: obj.NITRO_UPSELL, dismissibleContent: dismissible_content.DismissibleContent.ORB_WALLET_NITRO_UPSELL_CTA_CARD_MOBILE, ctaObject: AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD_NITRO_UPSELL_CTA };
    push2(obj3);
  }
  return items;
}
function BaseOrbWalletPrimaryCard(buttonVariant) {
  let backdrop;
  let buttonIcon;
  let buttonText;
  let graphicAccessibilityLabel;
  let intl;
  let onClose;
  let onCtaPress;
  let subTextDescription;
  let title;
  let str = buttonVariant.buttonVariant;
  ({ title, graphic, graphicAccessibilityLabel, backdrop, subTextDescription, buttonText, buttonIcon } = buttonVariant);
  if (str === undefined) {
    str = "secondary";
  }
  let str2 = buttonVariant.buttonSize;
  if (str2 === undefined) {
    str2 = "md";
  }
  let flag = buttonVariant.buttonLoading;
  if (flag === undefined) {
    flag = false;
  }
  ({ onCtaPress, onClose } = buttonVariant);
  const tmp = closure_16();
  const items = [backdrop, , , ];
  const Card = Card_Card.Card;
  const items1 = [<metroRequire style={tmp.primaryCardGraphic} accessible accessibilityRole="image" accessibilityLabel={graphicAccessibilityLabel}>{graphic}</metroRequire>, ];
  const items2 = [jsx(Text_Text.Text, { variant: "body-md/semibold", color: "text-strong", accessibilityRole: "header", children: title }), jsx(Text_Text.Text, { variant: "body-sm/normal", color: "text-default", children: subTextDescription })];
  items1[1] = <metroRequire style={tmp.primaryCardText}>{items2}</metroRequire>;
  items[1] = <metroRequire style={tmp.primaryCardContent}>{items1}</metroRequire>;
  items[2] = jsx(components_Button_Button.Button, { text: buttonText, size: str2, icon: buttonIcon, variant: str, loading: flag, onPress: onCtaPress });
  ({ variant: "icon-only", size: "sm", icon: null, accessibilityLabel: intl.string(intl5.t.cpT0Cq), onPress: onClose });
  const IconButton = IconButton2.IconButton;
  ({ size: "xxs", color: nativeDefault.colors.CONTROL_ICON_ONLY_ICON_DEFAULT });
  const XSmallIcon = XSmallIcon2.XSmallIcon;
  intl = intl5.intl;
  items[3] = <metroRequire style={tmp.primaryCardCloseButton}>{null}</metroRequire>;
  return <Card variant="secondary" border="faint" radius={16} style={tmp.primaryCard}>{items}</Card>;
}
function OrbWalletNitroGlow() {
  const tmp = closure_16();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_NITRO_PINK_START);
  obj2 = useToken;
  const token1 = obj2.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_NITRO_PINK_END);
  let items = [token, token1];
  const memo = react.useMemo(() => {
    const items = [token, token1];
    return items;
  }, items);
  _modDef6871;
  return <tmp5 style={tmp.nitroGlow} pointerEvents="none" maskElement={null}>{null}</tmp5>;
}
function OrbWalletOrbsArcadePrimaryCard(arg0) {
  let onClose;
  let onCtaPress;
  ({ onCtaPress, onClose } = arg0);
  const intl = intl5.intl;
  const intl2 = intl5.intl;
  const intl3 = intl5.intl;
  const intl4 = intl5.intl;
  return <BaseOrbWalletPrimaryCard title={intl.string(_modDef2416["C0Od/f"])} graphic={null} graphicAccessibilityLabel={intl2.string(_modDef2416.iKGy5C)} subTextDescription={intl3.string(_modDef2416.KhwPWn)} buttonText={intl4.string(_modDef2416.DpJ1Ap)} onCtaPress={onCtaPress} onClose={onClose} />;
}
function OrbWalletShopPrimaryCard(arg0) {
  let onClose;
  let onCtaPress;
  ({ onCtaPress, onClose } = arg0);
  const intl = intl5.intl;
  const intl2 = intl5.intl;
  const intl3 = intl5.intl;
  const intl4 = intl5.intl;
  return <BaseOrbWalletPrimaryCard title={intl.string(_modDef2416.v8QrJf)} graphic={graphic2} graphicAccessibilityLabel={intl2.string(_modDef2416.qa1xyr)} subTextDescription={intl3.string(_modDef2416.HACucK)} buttonText={intl4.string(_modDef2416["7raRgL"])} buttonIcon={AssetRegistryDefault2} buttonVariant="primary" buttonSize="sm" onCtaPress={onCtaPress} onClose={onClose} />;
}
function OrbWalletNitroUpsellPrimaryCard(arg0) {
  let multiplier;
  let onClose;
  let onCtaPress;
  ({ onCtaPress, onClose, multiplier } = arg0);
  const intl = intl5.intl;
  const intl2 = intl5.intl;
  const intl3 = intl5.intl;
  const intl4 = intl5.intl;
  return <BaseOrbWalletPrimaryCard title={intl.string(_modDef2416.ZqCAos)} graphic={graphic} backdrop={null} graphicAccessibilityLabel={intl2.string(_modDef2416.FkfrRH)} subTextDescription={intl3.format(_modDef2416.BzzCNE, { multiplier })} buttonText={intl4.string(_modDef2416.U9UQJE)} buttonIcon={AssetRegistryDefault} buttonVariant="expressive" onCtaPress={onCtaPress} onClose={onClose} />;
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ ContentDismissActionType: metroImportAll, DismissibleContentGroupName: c9 } = DismissibleContentConstants);
const PremiumTypes = PremiumConstants.PremiumTypes;
const jsx = Fragment.jsx;
const jsxs = Fragment.jsxs;
const OrbWalletPrimaryCardType = { NITRO_UPSELL: "nitro_upsell", SHOP_ORBS: "shop_orbs", ORBS_ARCADE: "orbs_arcade" };
let obj2 = { NITRO_GLOW_HEIGHT: 72, HORIZONTAL_START: { x: 0, y: 0.5 }, HORIZONTAL_END: { x: 1, y: 0.5 }, VERTICAL_START: { x: 0.5, y: 0 }, VERTICAL_END: { x: 0.5, y: 1 } };
let createStyles = createStyles_mod;
let obj3 = { primaryCard: obj4, nitroGlow: { position: "absolute", top: 0, left: 0, right: 0, height: obj2.NITRO_GLOW_HEIGHT }, primaryCardContent: obj5, primaryCardGraphic: { width: 56, height: 56, alignItems: "center", justifyContent: "center" }, primaryCardText: obj6, primaryCardCloseButton: obj7 };
obj4 = { gap: nativeDefault.space.PX_16, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingEnd: nativeDefault.space.PX_24 };
obj6 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj7 = { position: "absolute", top: nativeDefault.space.PX_4, end: nativeDefault.space.PX_4 };
let closure_16 = createStyles(obj3);
let size = { asset: AssetRegistry, width: 56, height: 37 };
const graphic = <LocalSvg asset={AssetRegistry} width={56} height={37} />;
const graphic2 = <LocalSvg asset={AssetRegistry2} width={50} height={37} />;
size = size_mod;
let result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletCards.tsx");

export { OrbWalletPrimaryCardType };
export { getPrimaryCardCandidates };
export function useOrbWalletPrimaryCard(balance) {
  let cardType1;
  let closure_2;
  let items1;
  let items2;
  let obj5;
  let orbWalletAnalyticsPage;
  let tmp9;
  const f112457 = (dismissibleContent) => dismissibleContent.dismissibleContent;
  const tmp = orbWalletAnalyticsPage;
  let obj = orbWalletAnalyticsPage(16941);
  orbWalletAnalyticsPage = obj.useOrbWalletAnalyticsPage();
  obj2 = orbWalletAnalyticsPage(14730);
  const isPremiumSubscriber = obj2.useIsPremiumSubscriber(PremiumTypes.TIER_2);
  const items = [OrbChallengesStore];
  const obj3 = orbWalletAnalyticsPage(504);
  const stateFromStores = obj3.useStateFromStores(items, () => OrbChallengesStore.nitroGatedOrbMultiplier);
  const obj4 = { userHasPremium: isPremiumSubscriber, orbBalance: balance, isOrbsArcadeEnabled: obj5.useCanShowOrbsArcadeCard(), hasNitroGatedOrbMultiplier: null != stateFromStores };
  obj5 = orbWalletAnalyticsPage(16950);
  const arr2 = getPrimaryCardCandidates(obj4);
  const first = arr2[0];
  let cardType;
  if (first != null) {
    cardType = first.cardType;
  }
  if (cardType == null) {
    cardType = null;
  }
  const obj6 = { groupName: constants2.ORB_WALLET, bypassAutoDismiss: true };
  const tmpResult = tmp(9652);
  [importDefault, tmp9] = cardType1(tmpResult.useSelectedDismissibleContent(arr2.map(f112457), obj6), 2);
  dependencyMap = tmp9;
  const tmp8 = cardType1(tmpResult.useSelectedDismissibleContent(arr2.map(f112457), obj6), 2);
  const found = arr2.find((dismissibleContent) => dismissibleContent.dismissibleContent === importDefault);
  cardType1 = undefined;
  if (found != null) {
    cardType1 = found.cardType;
  }
  if (cardType1 == null) {
    cardType1 = null;
  }
  const tmp12 = useAnalyticsLocationsDefault;
  const analyticsLocations = tmp12(AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD).analyticsLocations;
  const tmpResult2 = tmp(16941);
  const openNitroCheckoutFromOrbWallet = tmpResult2.useOpenNitroCheckoutFromOrbWallet(AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD_NITRO_UPSELL_CTA);
  let ctaObject;
  if (found != null) {
    ctaObject = found.ctaObject;
  }
  const obj7 = {
    onCtaPress: analyticsLocations.useCallback(() => {
      let tmp9;
      if (null != ctaObject) {
        const obj = { pageType: orbWalletAnalyticsPage, sectionType: AnalyticsLocationDefault.ORB_WALLET_PRIMARY_CARD, ctaObject: tmp };
        const trackOrbsClick = VirtualCurrencyAnalyticsUtil.trackOrbsClick;
        VirtualCurrencyAnalyticsUtil;
        trackOrbsClick(obj);
        if (cardType1 === obj.ORBS_ARCADE) {
          const tmp10Result = OrbWalletUtils;
          const result = tmp10Result.navigateToOrbsArcadeFromOrbWallet();
        } else if (tmp16 === tmp17.SHOP_ORBS) {
          obj2 = { analyticsLocations };
          const tmp10Result2 = OrbWalletUtils;
          const result1 = tmp10Result2.navigateToShopFromOrbWallet(obj2);
        } else {
          openNitroCheckoutFromOrbWallet();
        }
        tmp9 = tmp9(metroImportAll.TAKE_ACTION);
      }
    }, items1),
    onClose: analyticsLocations.useCallback(() => tmp9(metroImportAll.DISMISS), items2),
    visibleCardType: cardType1,
    nitroGatedOrbMultiplier: stateFromStores,
    selectedCardType: cardType
  };
  items1 = [orbWalletAnalyticsPage, ctaObject, cardType1, analyticsLocations, openNitroCheckoutFromOrbWallet, tmp9];
  items2 = [tmp9];
  return obj7;
}
export function OrbWalletPrimaryCard(arg0) {
  let nitroGatedOrbMultiplier;
  let selectedCardType;
  let visibleCardType;
  ({ visibleCardType, nitroGatedOrbMultiplier, selectedCardType } = arg0);
  const merged = Object.assign(arg0, Object.assign({ visibleCardType: 0, nitroGatedOrbMultiplier: 0, selectedCardType: 0 }));
  if (obj.ORBS_ARCADE === visibleCardType) {
    const merged1 = Object.assign(merged);
    return <OrbWalletOrbsArcadePrimaryCard />;
  } else if (obj.SHOP_ORBS === visibleCardType) {
    const merged2 = Object.assign(merged);
    return <OrbWalletShopPrimaryCard />;
  } else if (obj.NITRO_UPSELL === visibleCardType) {
    let tmp3 = null;
    if (null != nitroGatedOrbMultiplier) {
      const merged3 = Object.assign(merged);
      tmp3 = <OrbWalletNitroUpsellPrimaryCard multiplier={nitroGatedOrbMultiplier} />;
    }
    return tmp3;
  } else {
    return null;
  }
}
