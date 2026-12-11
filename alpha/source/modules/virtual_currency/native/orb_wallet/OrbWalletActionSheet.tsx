// Module ID: 17044
// Function ID: 17045
// Name: OrbWalletActionSheet
// Dependencies: [19, 17, 1389, 15698, 17042, 1071, 21, 5242, 575, 17045, 7666, 17046, 504, 7693, 1113, 2421, 5762, 15700, 17043, 17047, 1258, 15699, 9551, 17050, 5671, 5302, 17061, 7652, 2]

// Module 17044 (OrbWalletActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1113 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import _modDef2421 from "module_2421" /* 2421 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7693 */;
import OrbChallengesStore2 from "OrbChallengesStore" /* 15698 */;
import OrbChallengeActionCreators from "OrbChallengeActionCreators" /* 15700 */;
import OrbWalletConstants from "OrbWalletConstants" /* 17042 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const OrbChallengesStore = OrbChallengesStore2;
let _require, importDefault;

let c10;
let obj2;
let obj3;
let obj4;
let unpackModuleId;
function StatefulOrbChallengesCard(reopenWallet) {
  let closure_1;
  let intl;
  reopenWallet = reopenWallet.reopenWallet;
  let orbWalletAnalyticsPage;
  let tmp = closure_12();
  importDefault = tmp;
  let obj = reopenWallet(orbWalletAnalyticsPage[9]);
  orbWalletAnalyticsPage = obj.useOrbWalletAnalyticsPage();
  const analyticsLocations = require("useAnalyticsLocations")().analyticsLocations;
  let obj2 = reopenWallet(orbWalletAnalyticsPage[11]);
  const fetchOrbChallenges = obj2.useFetchOrbChallenges({ shouldFetch: true });
  const challengesForOrbWallet = fetchOrbChallenges.challengesForOrbWallet;
  const refetch = fetchOrbChallenges.refetch;
  const hasFetchedChallenges = fetchOrbChallenges.hasFetchedChallenges;
  let obj3 = reopenWallet(orbWalletAnalyticsPage[12]);
  const items = [refetch];
  const stateFromStores = obj3.useStateFromStores(items, () => {
    const currentUser = refetch.getCurrentUser();
    const tmp = null != currentUser && !currentUser.isClaimed();
    return tmp;
  });
  const items1 = [stateFromStores];
  const obj4 = reopenWallet(orbWalletAnalyticsPage[12]);
  const orbChallengesDisplayError = obj4.useStateFromStoresObject(items1, () => ({ orbChallengesDisplayError: stateFromStores.orbChallengesDisplayError })).orbChallengesDisplayError;
  const obj5 = reopenWallet(orbWalletAnalyticsPage[9]);
  const openNitroCheckoutFromOrbWallet = obj5.useOpenNitroCheckoutFromOrbWallet(require("AnalyticsLocation").ORB_CHALLENGE_DISCOVERY_CLICK);
  const items2 = [orbChallengesDisplayError, refetch, stateFromStores, tmp.tryAgainLink];
  const items3 = [stateFromStores];
  const memo = analyticsLocations.useMemo(() => {
    let intl;
    let tmp2;
    let tryAgainLink;
    if (null != orbChallengesDisplayError) {
      let stringResult;
      if (orbChallengesDisplayError.errorType === orbChallengesDisplayError.CLAIM_CHALLENGE) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(_modDef2421.FYb5rH);
      } else {
        const intl2 = intl4.intl;
        const obj2 = {
          underlineHook(children) {
                const obj = {
                  variant: "body-sm/normal",
                  color: "text-default",
                  style: tryAgainLink.tryAgainLink,
                  onPress() {
                    return closure_1_5();
                  },
                  accessibilityRole: "button",
                  children
                };
                return closure_2_10(reopenWallet(orbWalletAnalyticsPage[16]).Text, obj);
              }
        };
        stringResult = intl2.format(_modDef2421.ggLzeg, obj2);
      }
      tmp2 = { type: "warning", message: stringResult, role: "status" };
      const obj3 = { type: "warning", message: stringResult, role: "status" };
    } else {
      tmp2 = null;
      if (stateFromStores) {
        let obj = { type: "info", message: intl.string(intl4.t.qxk9zo), role: "status" };
        intl = intl4.intl;
        tmp2 = obj;
      }
    }
    return tmp2;
  }, items2);
  const items4 = [challengesForOrbWallet, analyticsLocations, orbWalletAnalyticsPage, openNitroCheckoutFromOrbWallet, reopenWallet];
  const callback = analyticsLocations.useCallback((arg0) => {
    let resolved;
    const tmp = stateFromStores;
    if (tmp) {
      resolved = Promise.resolve();
    } else {
      const obj = OrbChallengeActionCreators;
      resolved = obj.claimOrbChallenge(arg0);
    }
    return resolved;
  }, items3);
  const memo1 = analyticsLocations.useMemo(() => {
    let openNitroCheckout;
    let pageType;
    return challengesForOrbWallet.map((achievementDefinitionId) => {
      let tmp = null;
      if (null != achievementDefinitionId.achievementDefinitionId) {
        tmp = reopenWallet(pageType[9]).ORB_CHALLENGE_DISCOVERY_CLICKS[achievementDefinitionId.achievementDefinitionId];
      }
      let closure_0 = tmp;
      let tmp4 = achievementDefinitionId;
      if (null != tmp) {
        let obj = {
          onDiscoveryClick() {
              const obj = reopenWallet(orbWalletAnalyticsPage[18]);
              const obj2 = { pageType, sectionType: closure_1(orbWalletAnalyticsPage[13]).ORB_WALLET, ctaObject: closure_1(orbWalletAnalyticsPage[13]).ORB_CHALLENGE_DISCOVERY_CLICK };
              obj.trackOrbsClick(obj2);
              const obj3 = { analyticsLocations, openNitroCheckout, reopenWallet };
              closure_0(obj3);
            }
        };
        const merged = Object.assign(achievementDefinitionId);
        tmp4 = obj;
      }
      return tmp4;
    });
  }, items4);
  const obj6 = { title: intl.string(require("module_2421").H6Ny8N), isLoading: !hasFetchedChallenges, inlineNoticeProps: memo, challenges: memo1, onClaim: callback };
  const OrbChallengesCard = reopenWallet(orbWalletAnalyticsPage[19]).OrbChallengesCard;
  intl = reopenWallet(orbWalletAnalyticsPage[14]).intl;
  return closure_10(OrbChallengesCard, obj6);
}
function OrbWalletContent(analyticsPage) {
  let analyticsLocations;
  let items2;
  let items3;
  let selectedCardType;
  analyticsPage = analyticsPage.analyticsPage;
  const reopenWallet = analyticsPage.reopenWallet;
  let tmp = closure_12();
  let obj = selectedCardType(analyticsLocations[22]);
  const balance = obj.useFetchVirtualCurrencyBalance().balance;
  const obj2 = selectedCardType(analyticsLocations[23]);
  const orbWalletPrimaryCard = obj2.useOrbWalletPrimaryCard(balance);
  const tmp2 = selectedCardType;
  selectedCardType = orbWalletPrimaryCard.selectedCardType;
  const tmp3 = analyticsLocations;
  analyticsLocations = undefined;
  analyticsLocations = analyticsPage(analyticsLocations[10])().analyticsLocations;
  const items = [OrbChallengesStore];
  const obj3 = selectedCardType(analyticsLocations[12]);
  const stateFromStoresObject = obj3.useStateFromStoresObject(items, () => ({ challengesForOrbWallet: OrbChallengesStore.challengesForOrbWallet, hasFetchedChallenges: OrbChallengesStore.hasFetchedChallenges }));
  const challengesForOrbWallet = stateFromStoresObject.challengesForOrbWallet;
  const hasFetchedChallenges = stateFromStoresObject.hasFetchedChallenges;
  const ref = challengesForOrbWallet.useRef(false);
  const items1 = [hasFetchedChallenges, challengesForOrbWallet, selectedCardType, analyticsLocations, analyticsPage];
  const effect = challengesForOrbWallet.useEffect(() => {
    let found;
    const tmp = hasFetchedChallenges && !ref.current;
    if (tmp) {
      ref.current = true;
      const obj = { location_stack: analyticsLocations, location_page: analyticsPage, location_section: AnalyticsLocationDefault.ORB_WALLET, location_object: AnalyticsLocationDefault.ORB_WALLET, wallet_primary_card_type: selectedCardType, wallet_visible_achievements: challengesForOrbWallet.map((achievementIdentifier) => achievementIdentifier.achievementIdentifier), wallet_visible_completed_achievements: found.map((achievementIdentifier) => achievementIdentifier.achievementIdentifier) };
      const track = AnalyticsUtilsDefault.track;
      const ORB_WALLET_VIEWED = AnalyticEvents.ORB_WALLET_VIEWED;
      AnalyticsUtilsDefault;
      found = challengesForOrbWallet.filter((achievementStatus) => achievementStatus.achievementStatus === selectedCardType(analyticsLocations[21]).UserAchievementStatus.COMPLETED);
      track(ORB_WALLET_VIEWED, obj);
    }
  }, items1);
  const effect1 = challengesForOrbWallet.useEffect(() => {
    const obj = selectedCardType(analyticsLocations[17]);
    const result = obj.ackOrbChallengesUnread();
  }, []);
  const obj4 = { style: tmp.container, children: items3 };
  const obj5 = { style: tmp.section, children: items2 };
  const obj6 = { orbBalance: balance, hideNitroUpsell: orbWalletPrimaryCard.visibleCardType === selectedCardType(analyticsLocations[23]).OrbWalletPrimaryCardType.NITRO_UPSELL };
  const OrbBalanceHeader = selectedCardType(analyticsLocations[19]).OrbBalanceHeader;
  items2 = [closure_10(OrbBalanceHeader, obj6), ];
  const obj7 = {};
  const OrbWalletPrimaryCard = selectedCardType(analyticsLocations[23]).OrbWalletPrimaryCard;
  const merged = Object.assign(orbWalletPrimaryCard);
  items2[1] = closure_10(OrbWalletPrimaryCard, obj7);
  items3 = [closure_11(hasFetchedChallenges, obj5), , , , ];
  let tmp10Result = null == orbWalletPrimaryCard.visibleCardType;
  const tmp8 = closure_11;
  if (tmp10Result) {
    const obj8 = { style: tmp.divider };
    tmp10Result = tmp10(tmp9, obj8);
  }
  items3[1] = tmp10Result;
  const obj9 = { style: tmp.section, children: closure_10(StatefulOrbChallengesCard, { reopenWallet }) };
  items3[2] = closure_10(hasFetchedChallenges, obj9);
  const obj10 = { style: tmp.divider };
  items3[3] = closure_10(hasFetchedChallenges, obj10);
  const obj11 = { style: tmp.section, children: closure_10(tmp2(tmp3[19]).OrbWalletFooter, {}) };
  items3[4] = closure_10(hasFetchedChallenges, obj11);
  return tmp8(hasFetchedChallenges, obj4);
}
const View = react_native.View;
let closure_7 = OrbChallengesStore2.OrbChallengesDisplayErrorType;
let closure_8 = OrbWalletConstants.ORB_WALLET_ACTION_SHEET_KEY;
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, section: obj3, tryAgainLink: { textDecorationLine: "underline" }, divider: obj4 };
obj2 = { width: "100%", paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj4 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_12 = createStyles(obj);
class OrbWalletActionSheet {
  constructor(source) {
    let AnalyticsLocationsProvider;
    let BottomSheet;
    let Provider;
    let obj2;
    let obj3;
    let obj4;
    _require = source;
    source = source.source;
    const analyticsPage = source.analyticsPage;
    const themeOverride = source.themeOverride;
    let items = [source];
    let items1 = [source];
    const ref = react.useRef(null);
    const callback = react.useCallback(() => {
      const obj = ActionSheetActionCreatorsDefault;
      obj.openLazy(() => Promise.resolve(closure_1_15), closure_8, source);
    }, items);
    const items2 = [analyticsPage];
    const memo = react.useMemo(() => {
      let items1;
      if (typeof source === "string") {
        const items = [tmp, AnalyticsLocationDefault.ORB_WALLET];
        items1 = items;
      } else {
        items1 = [AnalyticsLocationDefault.ORB_WALLET];
      }
      return items1;
    }, items1);
    const memo1 = react.useMemo(() => ({ analyticsPage }), items2);
    let obj = { theme: themeOverride, children: closure_10(AnalyticsLocationsProvider, obj2) };
    const ThemeContextProvider = require("native").ThemeContextProvider;
    obj2 = { newLocations: memo, children: closure_10(Provider, obj3) };
    AnalyticsLocationsProvider = require("AnalyticsLocationsProvider").AnalyticsLocationsProvider;
    obj3 = { value: memo1, children: closure_10(BottomSheet, obj4) };
    Provider = require("OrbWalletUtils").OrbWalletAnalyticsContext.Provider;
    obj4 = { ref, startExpanded: true, children: closure_10(OrbWalletContent, { analyticsPage, reopenWallet: callback }) };
    BottomSheet = require("Sheet/BottomSheet").BottomSheet;
    return closure_10(ThemeContextProvider, obj);
  }
}
let result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletActionSheet.tsx");

export default OrbWalletActionSheet;
