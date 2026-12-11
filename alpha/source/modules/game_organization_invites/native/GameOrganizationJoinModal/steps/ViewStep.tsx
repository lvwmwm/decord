// Module ID: 12345
// Function ID: 12346
// Name: ViewStep
// Dependencies: [32, 19, 11567, 12344, 21, 1506, 12340, 12341, 12342, 1266, 12337, 8042, 8044, 5761, 575, 12346, 12347, 12349, 5776, 1113, 2]
// Exports: ViewStep

// Module 12345 (ViewStep)
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import GameOrganizationJoinModalConstants from "GameOrganizationJoinModalConstants" /* 12344 */;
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
  let obj5;
  let obj9;
  let selectedCharacterId;
  let tmp12;
  code = code.code;
  _require = undefined;
  selectedCharacterId = undefined;
  let found;
  let obj = require("useNavigation");
  _require = obj.useNavigation();
  const tmp4 = selectedCharacterId(found[6])(code);
  let id;
  const tmp5 = selectedCharacterId(found[7]);
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  const obj2 = { invite: tmp4, step: constants.VIEW, type: require("discord_common/AnalyticsUtils").ImpressionTypes.MODAL };
  const tmp5Result = tmp5(id);
  const tmp3Result = selectedCharacterId(found[8]);
  tmp3Result(obj2);
  const tmpResult = require("useGameOrganizationCharacterEligibilityFetch");
  const data = tmpResult.useGameOrganizationCharacterEligibilityFetch(code).data;
  [selectedCharacterId, tmp12] = react.useState(null);
  found = undefined;
  if (data != null) {
    found = data.find((id) => id.id === first);
  }
  let tmp14 = null;
  if (null != tmp4) {
    const obj3 = { children: items1 };
    const ModalScreen = tmp(tmp2[11]).ModalScreen;
    const obj4 = { children: closure_8(Stack, obj5) };
    const ModalContent = tmp(tmp2[12]).ModalContent;
    obj5 = { spacing: selectedCharacterId(found[14]).space.PX_48, children: items };
    Stack = tmp(tmp2[13]).Stack;
    const obj6 = { invite: tmp4 };
    items = [closure_7(selectedCharacterId(found[15]), obj6), ];
    const obj7 = { characters: data, selectedCharacterId, onSelect: tmp12, displayNoun: tmp5Result.displayNoun };
    items[1] = closure_7(selectedCharacterId(found[16]), obj7);
    items1 = [closure_7(ModalContent, obj4), ];
    const obj8 = { children: closure_7(Button, obj9) };
    const ModalFooter = tmp(tmp2[17]).ModalFooter;
    obj9 = {
      text: intl.string(require("intl").t["3PatSz"]),
      size: "lg",
      disabled: null == found,
      onPress() {
          const obj = { character: found };
          return navigation.navigate(constants.ACCEPT, obj);
        }
    };
    Button = tmp(tmp2[18]).Button;
    intl = tmp(tmp2[19]).intl;
    items1[1] = closure_7(ModalFooter, obj8);
    tmp14 = closure_8(ModalScreen, obj3);
  }
  return tmp14;
}
