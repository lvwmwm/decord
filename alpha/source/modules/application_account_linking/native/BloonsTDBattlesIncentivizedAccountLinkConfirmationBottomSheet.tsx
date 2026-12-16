// Module ID: 20119
// Function ID: 20120
// Name: BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet
// Dependencies: [19, 1073, 21, 20117, 7737, 7764, 20112, 1114, 3931, 5845, 5740, 8424, 2]
// Exports: default

// Module 20119 (BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet)
import Fragment from "Fragment" /* 21 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import _modDef3931 from "module_3931" /* 3931 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7737 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7764 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8424 */;
import IncentivizedAccountLinkConfirmationPromoSheetDefault from "IncentivizedAccountLinkConfirmationPromoSheet" /* 20112 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/application_account_linking/native/BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet.tsx");

export default function BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet() {
  let analyticsLocations;
  let constants;
  let intl3;
  const bloonsTDBattlesUpsellExperiment = analyticsLocations(20117).bloonsTDBattlesUpsellExperiment;
  const orbQuantity = bloonsTDBattlesUpsellExperiment.useConfig({ location: "BloonsTDBattlesIncentivizedAccountLinkConfirmationBottomSheet" }).orbQuantity;
  const tmp = useAnalyticsLocationsDefault;
  analyticsLocations = tmp(AnalyticsLocationDefault.ACTION_SHEET).analyticsLocations;
  IncentivizedAccountLinkConfirmationPromoSheetDefault;
  const intl = analyticsLocations(1114).intl;
  const intl2 = analyticsLocations(1114).intl;
  let obj2 = {
    text: intl3.string(_modDef3931.Iw0mSJ),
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
  const Button = analyticsLocations(5845).Button;
  intl3 = analyticsLocations(1114).intl;
  return <tmp2 title={intl.formatToPlainString(_modDef3931["WdW7U/"], { orbCount: orbQuantity })} description={intl2.string(_modDef3931.DTk977)} actions={null} />;
};
