// Module ID: 12816
// Function ID: 12817
// Name: GameOrganizationLinkAccountActionSheet
// Dependencies: [1392, 21, 504, 11002, 7815, 12817, 7842, 2161, 1189, 1114, 2769, 5937, 9705, 575, 2]
// Exports: default

// Module 12816 (GameOrganizationLinkAccountActionSheet)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import getGameMediaRefURL from "getGameMediaRefURL" /* 2161 */;
import _modDef2769 from "module_2769" /* 2769 */;
import GameIcon from "GameIcon" /* 7842 */;
import PromoSheet2 from "PromoSheet" /* 11002 */;
import GameOrganizationLinkGraphicDefault from "GameOrganizationLinkGraphic" /* 12817 */;
import UserStore from "UserStore" /* 1392 */;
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
  ({ text: intl3.string(_modDef2769.qD9GKX), icon: null, iconPosition: "start", size: "lg", onPress: onLinkAccount });
  const Button = tmp(5937).Button;
  intl3 = tmp(1114).intl;
  ({ size: "sm", color: nativeDefault.colors.WHITE });
  const ExperimentalGameControllerLinkIcon = tmp(9705).ExperimentalGameControllerLinkIcon;
  return <PromoSheet header={null} illustration={null} title={intl.formatToPlainString(_modDef2769.a1DdcF, { gameName, displayNoun })} description={intl2.formatToPlainString(_modDef2769["xd+PSv"], { displayNoun })} actions={null} />;
};
