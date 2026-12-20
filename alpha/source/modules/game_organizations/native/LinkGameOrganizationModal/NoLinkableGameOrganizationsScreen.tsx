// Module ID: 20989
// Function ID: 20990
// Name: NoLinkableGameOrganizationsScreen
// Dependencies: [19, 20988, 21, 12617, 8115, 8117, 20990, 1114, 2708, 12625, 5841, 2]
// Exports: default

// Module 20989 (NoLinkableGameOrganizationsScreen)
import intl4 from "intl" /* 1114 */;
import _modDef2708 from "module_2708" /* 2708 */;
import components_Button_Button from "components/Button/Button" /* 5841 */;
import ModalScreen2 from "ModalScreen" /* 8115 */;
import ModalContent2 from "ModalContent" /* 8117 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12617 */;
import ModalFooter2 from "ModalFooter" /* 12625 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20988 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20990 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const onPress = LinkGameOrganizationModalConstants.closeLinkGameOrganizationModal;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/NoLinkableGameOrganizationsScreen.tsx");

export default function NoLinkableGameOrganizationsScreen(game) {
  let Button;
  let intl;
  let intl2;
  let intl3;
  let items;
  let obj3;
  let obj4;
  let obj6;
  let tmp2;
  game = game.game;
  const tmp = useGameOrganizationApplicationConfigDefault;
  const displayNoun = tmp(game.getOfficialApplicationId()).displayNoun;
  const obj = { children: items };
  const ModalScreen = ModalScreen2.ModalScreen;
  const obj2 = { children: React3(tmp2, obj3) };
  const ModalContent = ModalContent2.ModalContent;
  obj3 = { title: intl.formatToPlainString(_modDef2708.Jua0d6, { displayNoun }), subtitle: intl2.formatToPlainString(_modDef2708["uJQ/fg"], obj4) };
  tmp2 = LinkGameOrganizationStepHeaderDefault;
  intl = intl4.intl;
  intl2 = intl4.intl;
  obj4 = { displayNoun, gameName: game.name };
  items = [React3(ModalContent, obj2), ];
  const obj5 = { children: React3(Button, obj6) };
  const ModalFooter = ModalFooter2.ModalFooter;
  obj6 = { text: intl3.string(intl4.t["NX+WJN"]), size: "lg", onPress };
  Button = components_Button_Button.Button;
  intl3 = intl4.intl;
  items[1] = React3(ModalFooter, obj5);
  return hasOwnProperty(ModalScreen, obj);
};
