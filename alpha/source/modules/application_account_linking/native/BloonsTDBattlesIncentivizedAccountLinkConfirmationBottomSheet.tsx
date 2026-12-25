// Module ID: 20339
// Function ID: 20340
// Name: BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet
// Dependencies: [19, 1073, 21, 20337, 7834, 7861, 20333, 1114, 3977, 5939, 5834, 8523, 2]
// Exports: default

// Module 20339 (BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet)
import Fragment from "Fragment" /* 21 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import _modDef3977 from "module_3977" /* 3977 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7834 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8523 */;
import IncentivizedAccountLinkConfirmationPromoSheetDefault from "IncentivizedAccountLinkConfirmationPromoSheet" /* 20333 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/application_account_linking/native/BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet.tsx");

export default function BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet() {
  let analyticsLocations;
  let constants;
  let intl3;
  const bloonsTDBattlesUpsellExperiment = analyticsLocations(20337).bloonsTDBattlesUpsellExperiment;
  const orbQuantity = bloonsTDBattlesUpsellExperiment.useConfig({ location: "BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet" }).orbQuantity;
  const tmp = useAnalyticsLocationsDefault;
  analyticsLocations = tmp(AnalyticsLocationDefault.ACTION_SHEET).analyticsLocations;
  IncentivizedAccountLinkConfirmationPromoSheetDefault;
  const intl = analyticsLocations(1114).intl;
  const intl2 = analyticsLocations(1114).intl;
  let obj2 = {
    text: intl3.string(_modDef3977.Iw0mSJ),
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
  const Button = analyticsLocations(5939).Button;
  intl3 = analyticsLocations(1114).intl;
  return <tmp2 title={intl.formatToPlainString(_modDef3977["WdW7U/"], { orbCount: orbQuantity })} description={intl2.string(_modDef3977.DTk977)} actions={null} />;
};
