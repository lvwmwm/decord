// Module ID: 12656
// Function ID: 12657
// Name: GameOrganizationLinkAccountActionSheet
// Dependencies: [1391, 21, 504, 10889, 7719, 12657, 7744, 2160, 1189, 1114, 2706, 5841, 9591, 575, 2]
// Exports: default

// Module 12656 (GameOrganizationLinkAccountActionSheet)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import getGameMediaRefURL from "getGameMediaRefURL" /* 2160 */;
import _modDef2706 from "module_2706" /* 2706 */;
import GameIcon from "GameIcon" /* 7744 */;
import PromoSheet2 from "PromoSheet" /* 10889 */;
import GameOrganizationLinkGraphicDefault from "GameOrganizationLinkGraphic" /* 12657 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const GameIconDefault = GameIcon;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx");

export default function GameOrganizationLinkAccountActionSheet(arg0) {
  let application;
  let currentUser;
  let displayNoun;
  let game;
  let gameName;
  let intl3;
  let onLinkAccount;
  ({ application, game, displayNoun } = arg0);
  ({ gameName, onLinkAccount } = arg0);
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const PromoSheet = PromoSheet2.PromoSheet;
  let tmp7 = application;
  GameOrganizationLinkGraphicDefault;
  GameIconDefault;
  if (null != game) {
    tmp7 = application;
    const tmpResult = getGameMediaRefURL;
    if (tmpResult.hasGameMediaRef(game.icon)) {
      tmp7 = game;
    }
  }
  ({ game: tmp7, size: GameIcon.GameIconSizes.LARGE });
  let avatarSource;
  const Avatar = tmp(1189).Avatar;
  if (stateFromStores != null) {
    avatarSource = stateFromStores.getAvatarSource(undefined);
  }
  if (avatarSource == null) {
    avatarSource = null;
  }
  ({ source: avatarSource, size: native.AvatarSizes.XXLARGE });
  const intl = tmp(1114).intl;
  const intl2 = tmp(1114).intl;
  ({ text: intl3.string(_modDef2706.qD9GKX), icon: null, iconPosition: "start", size: "lg", onPress: onLinkAccount });
  const Button = tmp(5841).Button;
  intl3 = tmp(1114).intl;
  ({ size: "sm", color: nativeDefault.colors.WHITE });
  const ExperimentalGameControllerLinkIcon = tmp(9591).ExperimentalGameControllerLinkIcon;
  return <PromoSheet header={null} illustration={null} title={intl.formatToPlainString(_modDef2706.a1DdcF, { gameName, displayNoun })} description={intl2.formatToPlainString(_modDef2706["xd+PSv"], { displayNoun })} actions={null} />;
};
