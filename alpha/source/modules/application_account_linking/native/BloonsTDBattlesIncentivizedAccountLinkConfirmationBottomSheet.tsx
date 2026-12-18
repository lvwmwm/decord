// Module ID: 20237
// Function ID: 20238
// Name: BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet
// Dependencies: [19, 1073, 21, 20235, 7762, 7789, 20231, 1114, 3942, 5869, 5764, 8449, 2]
// Exports: default

// Module 20237 (BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet)
import Fragment from "Fragment" /* 21 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import _modDef3942 from "module_3942" /* 3942 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7762 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7789 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8449 */;
import IncentivizedAccountLinkConfirmationPromoSheetDefault from "IncentivizedAccountLinkConfirmationPromoSheet" /* 20231 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/application_account_linking/native/BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet.tsx");

export default function BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet() {
  let analyticsLocations;
  let constants;
  let intl3;
  const bloonsTDBattlesUpsellExperiment = analyticsLocations(20235).bloonsTDBattlesUpsellExperiment;
  const orbQuantity = bloonsTDBattlesUpsellExperiment.useConfig({ location: "BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet" }).orbQuantity;
  const tmp = useAnalyticsLocationsDefault;
  analyticsLocations = tmp(AnalyticsLocationDefault.ACTION_SHEET).analyticsLocations;
  IncentivizedAccountLinkConfirmationPromoSheetDefault;
  const intl = analyticsLocations(1114).intl;
  const intl2 = analyticsLocations(1114).intl;
  let obj2 = {
    text: intl3.string(_modDef3942.Iw0mSJ),
    variant: "primary",
    size: "lg",
    onPress: function handleStoreRedirect() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet();
      const obj2 = CollectiblesActionCreators;
      const obj3 = { analyticsLocations, analyticsSource: AnalyticsLocationDefault.ACTION_SHEET, screen: constants.FEATURED_PAGE };
      const result = obj2.openCollectiblesShopMobile(obj3);
    }
  };
  const Button = analyticsLocations(5869).Button;
  intl3 = analyticsLocations(1114).intl;
  return <tmp2 title={intl.formatToPlainString(_modDef3942["WdW7U/"], { orbCount: orbQuantity })} description={intl2.string(_modDef3942.DTk977)} actions={null} />;
};
