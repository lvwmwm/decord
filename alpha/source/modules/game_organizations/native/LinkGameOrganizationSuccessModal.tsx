// Module ID: 21001
// Function ID: 21002
// Name: LinkGameOrganizationSuccessModal
// Dependencies: [19, 5179, 20978, 21, 5894, 504, 8128, 8130, 5845, 575, 12542, 7762, 6793, 20983, 1114, 2698, 12508, 5860, 7454, 6970, 12305, 2]
// Exports: default

// Module 21001 (LinkGameOrganizationSuccessModal)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import _modDef2698 from "module_2698" /* 2698 */;
import Stack_Stack from "Stack/Stack" /* 5845 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import GuildIcon from "GuildIcon" /* 6793 */;
import NavigatorHeader from "NavigatorHeader" /* 6970 */;
import GameIcon from "GameIcon" /* 7762 */;
import ModalScreen2 from "ModalScreen" /* 8128 */;
import ModalContent2 from "ModalContent" /* 8130 */;
import GameOrganizationLinkGraphicDefault from "GameOrganizationLinkGraphic" /* 12542 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20983 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5179 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;
const GameIconDefault = GameIcon;
let _require;

let hasOwnProperty;
let metroRequire;
function closeLinkGameOrganizationSuccessModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_4);
}
function LinkGameOrganizationSuccessScreen(arg0) {
  let Button;
  let displayNoun;
  let game;
  let gameOrganizationName;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let obj11;
  let obj4;
  let obj5;
  let obj9;
  let require;
  let tmp6Result4;
  let tmp6Result5;
  ({ game, guildId: require } = arg0);
  ({ gameOrganizationName, displayNoun } = arg0);
  const items = [GuildStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(_require));
  const ModalScreen = ModalScreen2.ModalScreen;
  const ModalContent = ModalContent2.ModalContent;
  const obj2 = { spacing: nativeDefault.space.PX_24, children: items1 };
  const Stack = Stack_Stack.Stack;
  let tmp5Result = null != stateFromStores;
  if (tmp5Result) {
    const obj3 = { start: closure_5(tmp6Result4, obj4), end: closure_5(tmp6Result5, obj5) };
    obj4 = { game, size: GameIcon.GameIconSizes.LARGE };
    const tmp6Result = GameOrganizationLinkGraphicDefault;
    tmp6Result4 = GameIconDefault;
    obj5 = { guild: stateFromStores, size: GuildIcon.GuildIconSizes.XXLARGE };
    tmp6Result5 = GuildIconDefault;
    tmp5Result = tmp5(tmp6Result, obj3);
  }
  const obj6 = { children: items2 };
  items1 = [tmp5Result, ];
  const obj7 = { children: closure_6(Stack, obj2) };
  const obj8 = { title: intl.formatToPlainString(_modDef2698.LicF4i, { gameOrganizationName }), subtitle: intl2.formatToPlainString(_modDef2698.kD0uzP, obj9) };
  const tmp6Result6 = LinkGameOrganizationStepHeaderDefault;
  intl = tmp(1114).intl;
  intl2 = tmp(1114).intl;
  obj9 = { displayNoun, gameName: game.name };
  items1[1] = closure_5(tmp6Result6, obj8);
  items2 = [closure_5(ModalContent, obj7), ];
  const obj10 = { children: closure_5(Button, obj11) };
  const ModalFooter = tmp(12508).ModalFooter;
  obj11 = { text: intl3.string(_modDef2698.jlrwIu), size: "lg", onPress: closeLinkGameOrganizationSuccessModal };
  Button = tmp(5860).Button;
  intl3 = tmp(1114).intl;
  items2[1] = closure_5(ModalFooter, obj10);
  return closure_6(ModalScreen, obj6);
}
let closure_4 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_SUCCESS_MODAL_KEY;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const constants = { SUCCESS: "SUCCESS" };
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationSuccessModal.tsx");

export default function LinkGameOrganizationSuccessModal(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("Navigator");
  const items = [arg0];
  const navigatorScreens = obj.useNavigatorScreens(() => {
    let obj3;
    let obj = {};
    const SUCCESS = constants.SUCCESS;
    const obj2 = {
      headerLeft: obj3.getHeaderCloseButton(closeLinkGameOrganizationSuccessModal),
      headerTitle() {
        return null;
      },
      render() {
        const obj = {};
        const merged = Object.assign(closure_1_0);
        return closure_2_5(LinkGameOrganizationSuccessScreen, obj);
      }
    };
    obj[SUCCESS] = obj2;
    obj3 = NavigatorHeader;
    return obj;
  }, items);
  let obj2 = { screens: navigatorScreens, initialRouteName: constants.SUCCESS, gradientColor: "purple" };
  return closure_5(require("Modal").Modal, obj2);
};
