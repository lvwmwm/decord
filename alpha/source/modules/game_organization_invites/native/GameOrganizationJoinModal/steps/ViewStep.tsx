// Module ID: 12203
// Function ID: 12204
// Name: ViewStep
// Dependencies: [32, 19, 11451, 12202, 21, 1505, 12199, 12200, 1266, 12196, 7982, 7984, 5706, 575, 12204, 12205, 12207, 5721, 1113, 2]
// Exports: ViewStep

// Module 12203 (ViewStep)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11451 */;
import GameOrganizationJoinModalConstants from "GameOrganizationJoinModalConstants" /* 12202 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportAll;
let metroImportDefault;
const constants = GameOrganizationInviteConstants.GameOrganizationInviteJoinImpressionSteps;
let closure_6 = GameOrganizationJoinModalConstants.GameOrganizationJoinScenes;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/steps/ViewStep.tsx");

export function ViewStep(code) {
  let Button;
  let Stack;
  let intl;
  let items;
  let items1;
  let obj10;
  let obj6;
  let selectedCharacterId;
  let tmp9;
  code = code.code;
  _require = undefined;
  selectedCharacterId = undefined;
  let found;
  let obj = require("useNavigation");
  _require = obj.useNavigation();
  const tmp4 = selectedCharacterId(found[6])(code);
  const obj2 = { invite: tmp4, step: constants.VIEW, type: require("discord_common/AnalyticsUtils").ImpressionTypes.MODAL };
  const tmp5 = selectedCharacterId(found[7]);
  tmp5(obj2);
  const obj3 = require("useGameOrganizationCharacterEligibilityFetch");
  const data = obj3.useGameOrganizationCharacterEligibilityFetch(code).data;
  [selectedCharacterId, tmp9] = react.useState(null);
  found = undefined;
  if (data != null) {
    found = data.find((id) => id.id === first);
  }
  let tmp11 = null;
  if (null != tmp4) {
    const obj4 = { children: items1 };
    const ModalScreen = tmp(tmp2[10]).ModalScreen;
    const obj5 = { children: closure_8(Stack, obj6) };
    const ModalContent = tmp(tmp2[11]).ModalContent;
    obj6 = { spacing: selectedCharacterId(found[13]).space.PX_48, children: items };
    Stack = tmp(tmp2[12]).Stack;
    const obj7 = { invite: tmp4 };
    items = [closure_7(selectedCharacterId(found[14]), obj7), ];
    const obj8 = { characters: data, selectedCharacterId, onSelect: tmp9, displayNoun: tmp4.displayNoun };
    items[1] = closure_7(selectedCharacterId(found[15]), obj8);
    items1 = [closure_7(ModalContent, obj5), ];
    const obj9 = { children: closure_7(Button, obj10) };
    const ModalFooter = tmp(tmp2[16]).ModalFooter;
    obj10 = {
      text: intl.string(require("intl").t["3PatSz"]),
      size: "lg",
      disabled: null == found,
      onPress() {
          const obj = { character: found };
          return navigation.navigate(constants.ACCEPT, obj);
        }
    };
    Button = tmp(tmp2[17]).Button;
    intl = tmp(tmp2[18]).intl;
    items1[1] = closure_7(ModalFooter, obj9);
    tmp11 = closure_8(ModalScreen, obj4);
  }
  return tmp11;
}
