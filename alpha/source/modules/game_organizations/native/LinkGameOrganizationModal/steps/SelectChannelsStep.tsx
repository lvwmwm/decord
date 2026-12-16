// Module ID: 20954
// Function ID: 20955
// Name: SelectChannelsStep
// Dependencies: [19, 20947, 21, 1507, 12487, 8120, 8122, 20949, 1114, 2695, 12495, 6162, 5845, 2]
// Exports: SelectChannelsStep

// Module 20954 (SelectChannelsStep)
import _modDef2695 from "module_2695" /* 2695 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12487 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20949 */;
import react from "react" /* 19 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20947 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
({ LinkGameOrganizationScenes: c3, closeLinkGameOrganizationModal: closure_4 } = LinkGameOrganizationModalConstants);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectChannelsStep.tsx");

export function SelectChannelsStep(game) {
  let ButtonGroup;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let obj4;
  let obj6;
  let tmp2;
  game = game.game;
  _require = undefined;
  const obj = require("useNavigation");
  _require = obj.useNavigation();
  const tmp = useGameOrganizationApplicationConfigDefault;
  const displayNoun = tmp(game.getOfficialApplicationId()).displayNoun;
  const obj2 = { children: items };
  const ModalScreen = require("ModalScreen").ModalScreen;
  const obj3 = { children: closure_5(tmp2, obj4) };
  const ModalContent = require("ModalContent").ModalContent;
  obj4 = { title: intl.formatToPlainString(_modDef2695["z/blIz"], { displayNoun }), subtitle: intl2.string(_modDef2695.KHLp70) };
  tmp2 = LinkGameOrganizationStepHeaderDefault;
  intl = require("intl").intl;
  intl2 = require("intl").intl;
  items = [closure_5(ModalContent, obj3), ];
  const obj5 = { children: closure_6(ButtonGroup, obj6) };
  const ModalFooter = require("ModalFooter").ModalFooter;
  obj6 = { children: items1 };
  ButtonGroup = require("ButtonGroup").ButtonGroup;
  const obj7 = {
    text: intl3.string(require("intl").t["3PatSz"]),
    size: "lg",
    onPress() {
      return navigation.navigate(constants.REVIEW);
    }
  };
  const Button = require("components/Button/Button").Button;
  intl3 = require("intl").intl;
  items1 = [closure_5(Button, obj7), ];
  const obj8 = { text: intl4.string(require("intl").t["ETE/oC"]), size: "lg", variant: "secondary", onPress };
  const Button2 = require("components/Button/Button").Button;
  intl4 = require("intl").intl;
  items1[1] = closure_5(Button2, obj8);
  items[1] = closure_5(ModalFooter, obj5);
  return closure_6(ModalScreen, obj2);
}
