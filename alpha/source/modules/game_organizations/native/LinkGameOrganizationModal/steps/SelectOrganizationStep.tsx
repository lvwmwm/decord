// Module ID: 20955
// Function ID: 20956
// Name: SelectOrganizationStep
// Dependencies: [32, 19, 20952, 21, 1507, 12489, 8120, 8122, 5830, 575, 20954, 1114, 2695, 8175, 5984, 20956, 12497, 5845, 2]
// Exports: SelectOrganizationStep

// Module 20955 (SelectOrganizationStep)
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20952 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportDefault;
let metroRequire;
let closure_5 = LinkGameOrganizationModalConstants.LinkGameOrganizationScenes;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx");

export function SelectOrganizationStep(gameOrganizations) {
  let Button;
  let constants;
  let error;
  let first;
  let formatToPlainStringResult;
  let game;
  let id;
  let intl;
  let intl4;
  let items;
  let items1;
  let obj10;
  let tmp7;
  let tmp9Result;
  ({ game, error } = gameOrganizations);
  _require = undefined;
  first = undefined;
  const tmp = _require;
  gameOrganizations = gameOrganizations.gameOrganizations;
  let obj = require("useNavigation");
  _require = obj.useNavigation();
  const tmp4 = first(12489);
  const displayNoun = tmp4(game.getOfficialApplicationId()).displayNoun;
  [first, tmp7] = react.useState(null);
  const ModalScreen = require("ModalScreen").ModalScreen;
  const ModalContent = require("ModalContent").ModalContent;
  const obj2 = { spacing: first(575).space.PX_32, children: items };
  const Stack = require("Stack/Stack").Stack;
  const obj3 = { title: intl.formatToPlainString(first(2695).GdDUCS, { displayNoun }), subtitle: formatToPlainStringResult };
  const tmp10 = first(20954);
  intl = require("intl").intl;
  formatToPlainStringResult = undefined;
  if (null == error) {
    const intl2 = tmp(1114).intl;
    const obj4 = { displayNoun, gameName: game.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp3(2695).mI9ID5, obj4);
  }
  items = [closure_6(tmp10, obj3), ];
  if (null != error) {
    let anyErrorMessage;
    const InlineNotice = tmp(8175).InlineNotice;
    if (error instanceof tmp(5984).APIError) {
      anyErrorMessage = error.getAnyErrorMessage();
    } else {
      const intl3 = tmp(1114).intl;
      anyErrorMessage = intl3.string(tmp(1114).t["rTU7/z"]);
    }
    const obj5 = { type: "critical", role: "alert", message: anyErrorMessage };
    tmp9Result = tmp9(InlineNotice, obj5);
  } else {
    const obj6 = { gameOrganizations, selectedGameOrganizationId: id, onSelect: tmp7, displayNoun };
    id = undefined;
    const tmp3Result = first(20956);
    if (first != null) {
      id = first.id;
    }
    if (id == null) {
      id = null;
    }
    tmp9Result = tmp9(tmp3Result, obj6);
  }
  const obj7 = { children: items1 };
  items[1] = tmp9Result;
  items1 = [, ];
  const obj8 = { children: closure_7(Stack, obj2) };
  items1[0] = closure_6(ModalContent, obj8);
  const obj9 = { children: closure_6(Button, obj10) };
  const ModalFooter = tmp(12497).ModalFooter;
  obj10 = {
    text: intl4.string(tmp(1114).t["3PatSz"]),
    size: "lg",
    disabled: null == first,
    onPress() {
      if (null != first) {
        const obj = { gameOrganization: tmp };
        navigation.navigate(constants.SELECT_CHANNELS, obj);
      }
    }
  };
  Button = tmp(5845).Button;
  intl4 = tmp(1114).intl;
  items1[1] = closure_6(ModalFooter, obj9);
  return closure_7(ModalScreen, obj7);
}
