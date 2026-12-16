// Module ID: 12528
// Function ID: 12529
// Name: GameOrganizationLinkAccountActionSheet
// Dependencies: [17, 1390, 21, 5310, 575, 504, 10885, 7722, 5830, 7747, 2159, 1189, 1114, 2693, 5845, 9591, 2]
// Exports: default

// Module 12528 (GameOrganizationLinkAccountActionSheet)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import getGameMediaRefURL from "getGameMediaRefURL" /* 2159 */;
import _modDef2693 from "module_2693" /* 2693 */;
import Stack_Stack from "Stack/Stack" /* 5830 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7722 */;
import GameIcon from "GameIcon" /* 7747 */;
import PromoSheet2 from "PromoSheet" /* 10885 */;
import UserStore from "UserStore" /* 1390 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

const GameIconDefault = GameIcon;

let hasOwnProperty;
let metroRequire;
let obj2;
let size;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { linkDots: obj2, linkDot: size };
obj2 = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { width: 7, height: 7, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_MUTED };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkAccountActionSheet.tsx");

export default function GameOrganizationLinkAccountActionSheet(arg0) {
  let Button;
  let ExperimentalGameControllerLinkIcon;
  let Stack;
  let application;
  let currentUser;
  let displayNoun;
  let game;
  let gameName;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let obj10;
  let obj11;
  let obj3;
  let onLinkAccount;
  ({ application, game, displayNoun } = arg0);
  ({ gameName, onLinkAccount } = arg0);
  const tmp = closure_7();
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = { header: hasOwnProperty(BottomSheetTitleHeader.BottomSheetTitleHeader, { title: null }), illustration: metroRequire(Stack, obj3), title: intl.formatToPlainString(_modDef2693.a1DdcF, { gameName, displayNoun }), description: intl2.formatToPlainString(_modDef2693["xd+PSv"], { displayNoun }), actions: hasOwnProperty(Button, obj10) };
  const PromoSheet = PromoSheet2.PromoSheet;
  obj3 = { direction: "horizontal", justify: "center", align: "center", spacing: nativeDefault.space.PX_10, children: items1 };
  Stack = Stack_Stack.Stack;
  let tmp8 = application;
  const tmp7 = GameIconDefault;
  if (null != game) {
    tmp8 = application;
    const tmp2Result = getGameMediaRefURL;
    if (tmp2Result.hasGameMediaRef(game.icon)) {
      tmp8 = game;
    }
  }
  items1 = [, , ];
  const obj4 = { game: tmp8, size: GameIcon.GameIconSizes.LARGE };
  items1[0] = hasOwnProperty(tmp7, obj4);
  const obj5 = { style: tmp.linkDots, children: items2 };
  items2 = [, , ];
  const obj6 = { style: tmp.linkDot };
  items2[0] = hasOwnProperty(View, obj6);
  const obj7 = { style: tmp.linkDot };
  items2[1] = hasOwnProperty(View, obj7);
  const obj8 = { style: tmp.linkDot };
  items2[2] = hasOwnProperty(View, obj8);
  items1[1] = metroRequire(View, obj5);
  let avatarSource;
  const Avatar = tmp2(1189).Avatar;
  if (stateFromStores != null) {
    avatarSource = stateFromStores.getAvatarSource(undefined);
  }
  if (avatarSource == null) {
    avatarSource = null;
  }
  const obj9 = { source: avatarSource, size: native.AvatarSizes.XXLARGE };
  items1[2] = hasOwnProperty(Avatar, obj9);
  intl = tmp2(1114).intl;
  intl2 = tmp2(1114).intl;
  obj10 = { text: intl3.string(_modDef2693.qD9GKX), icon: hasOwnProperty(ExperimentalGameControllerLinkIcon, obj11), iconPosition: "start", size: "lg", onPress: onLinkAccount };
  Button = tmp2(5845).Button;
  intl3 = tmp2(1114).intl;
  obj11 = { size: "sm", color: nativeDefault.colors.WHITE };
  ExperimentalGameControllerLinkIcon = tmp2(9591).ExperimentalGameControllerLinkIcon;
  return hasOwnProperty(PromoSheet, obj2);
};
