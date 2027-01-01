// Module ID: 21202
// Function ID: 21203
// Name: NoLinkableGameOrganizationsScreen
// Dependencies: [19, 21201, 21, 13002, 8216, 8218, 21203, 1114, 2771, 13012, 5940, 2]
// Exports: default

// Module 21202 (NoLinkableGameOrganizationsScreen)
import intl4 from "intl" /* 1114 */;
import _modDef2771 from "module_2771" /* 2771 */;
import components_Button_Button from "components/Button/Button" /* 5940 */;
import ModalScreen2 from "ModalScreen" /* 8216 */;
import ModalContent2 from "ModalContent" /* 8218 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 13002 */;
import ModalFooter2 from "ModalFooter" /* 13012 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 21201 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 21203 */;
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
  obj3 = { title: intl.formatToPlainString(_modDef2771.Jua0d6, { displayNoun }), subtitle: intl2.formatToPlainString(_modDef2771["uJQ/fg"], obj4) };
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
