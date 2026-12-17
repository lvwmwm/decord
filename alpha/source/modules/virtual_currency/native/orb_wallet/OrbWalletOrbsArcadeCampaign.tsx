// Module ID: 17219
// Function ID: 17220
// Name: OrbWalletOrbsArcadeCampaign
// Dependencies: [1234, 1081, 504, 9813, 5151, 17220, 17221, 2]
// Exports: useCanShowOrbsArcadeCard

// Module 17219 (OrbWalletOrbsArcadeCampaign)
import get_initialized from "get initialized" /* 504 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import dismissible_content from "dismissible_content" /* 5151 */;
import DismissibleContentAvailability from "DismissibleContentAvailability" /* 9813 */;
import OrbsArcadeExperiment2 from "OrbsArcadeExperiment" /* 17220 */;
import OrbsHoldoutExperiment2 from "OrbsHoldoutExperiment" /* 17221 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import size from "module_2" /* 2 */;

const UserSettingsTypes = UserSettingsConstants.UserSettingsTypes;
const MobileOrbWallet = "MobileOrbWallet";
const result = size.fileFinishedImporting("modules/virtual_currency/native/orb_wallet/OrbWalletOrbsArcadeCampaign.tsx");

export function useCanShowOrbsArcadeCard() {
  let constants;
  let settings;
  let obj = get_initialized;
  const items = [UserSettingsProtoStore];
  let stateFromStores = obj.useStateFromStores(items, () => {
    const canShowScopedDismissibleContent = DismissibleContentAvailability.canShowScopedDismissibleContent;
    const userContent = settings.settings.userContent;
    let dismissedContents;
    const obj = { kind: "single_use", content: dismissible_content.DismissibleContent.ORB_WALLET_ORBS_ARCADE_CTA_CARD_MOBILE, scope: {} };
    const obj2 = settings;
    if (userContent != null) {
      dismissedContents = userContent.dismissedContents;
    }
    return canShowScopedDismissibleContent(obj, { dismissedContents }, obj2.hasLoaded(constants.PRELOADED_USER_SETTINGS));
  });
  const OrbsArcadeExperiment = OrbsArcadeExperiment2.OrbsArcadeExperiment;
  let obj2 = { location: MobileOrbWallet };
  const enabled = OrbsArcadeExperiment.useConfig(obj2, { autoTrackExposure: stateFromStores }).enabled;
  const OrbsHoldoutExperiment = OrbsHoldoutExperiment2.OrbsHoldoutExperiment;
  const obj3 = { location: MobileOrbWallet };
  const enabled2 = OrbsHoldoutExperiment.useConfig(obj3, { autoTrackExposure: stateFromStores }).enabled;
  if (stateFromStores) {
    stateFromStores = enabled;
  }
  if (stateFromStores) {
    stateFromStores = !enabled2;
  }
  return stateFromStores;
}
