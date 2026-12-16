// Module ID: 20960
// Function ID: 20961
// Name: ReviewStep
// Dependencies: [19, 20952, 21, 12489, 8120, 8122, 20954, 1114, 2695, 12497, 5845, 2]
// Exports: ReviewStep

// Module 20960 (ReviewStep)
import intl3 from "intl" /* 1114 */;
import _modDef2695 from "module_2695" /* 2695 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import ModalScreen2 from "ModalScreen" /* 8120 */;
import ModalContent2 from "ModalContent" /* 8122 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12489 */;
import ModalFooter2 from "ModalFooter" /* 12497 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20952 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20954 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const onPress = LinkGameOrganizationModalConstants.closeLinkGameOrganizationModal;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/ReviewStep.tsx");

export function ReviewStep(game) {
  let Button;
  let intl;
  let intl2;
  let items;
  let obj3;
  let obj5;
  let tmp2;
  game = game.game;
  const tmp = useGameOrganizationApplicationConfigDefault;
  const displayNoun = tmp(game.getOfficialApplicationId()).displayNoun;
  const obj = { children: items };
  const ModalScreen = ModalScreen2.ModalScreen;
  const obj2 = { children: React3(tmp2, obj3) };
  const ModalContent = ModalContent2.ModalContent;
  obj3 = { title: intl.string(_modDef2695["5Y95WX"]) };
  tmp2 = LinkGameOrganizationStepHeaderDefault;
  intl = intl3.intl;
  items = [React3(ModalContent, obj2), ];
  const obj4 = { children: React3(Button, obj5) };
  const ModalFooter = ModalFooter2.ModalFooter;
  obj5 = { text: intl2.formatToPlainString(_modDef2695.PzMRNg, { displayNoun }), size: "lg", onPress };
  Button = components_Button_Button.Button;
  intl2 = intl3.intl;
  items[1] = React3(ModalFooter, obj4);
  return hasOwnProperty(ModalScreen, obj);
}
