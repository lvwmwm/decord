// Module ID: 13007
// Function ID: 13008
// Name: ViewStep
// Dependencies: [32, 19, 13006, 21, 1509, 13001, 13002, 12998, 13003, 13008, 1267, 8216, 8218, 5925, 575, 13009, 13010, 13012, 5940, 1114, 2]
// Exports: ViewStep

// Module 13007 (ViewStep)
import GameOrganizationJoinModalConstants from "GameOrganizationJoinModalConstants" /* 13006 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportDefault;
let metroRequire;
let closure_5 = GameOrganizationJoinModalConstants.GameOrganizationJoinScenes;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/steps/ViewStep.tsx");

export function ViewStep(code) {
  let Button;
  let Stack;
  let constants;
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
  const tmp4 = selectedCharacterId(found[5])(code);
  let id;
  const tmp5 = selectedCharacterId(found[6]);
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  const tmp5Result = tmp5(id);
  const tmpResult = require("useGameOrganizationCharacterEligibilityFetch");
  const data = tmpResult.useGameOrganizationCharacterEligibilityFetch(code).data;
  const obj2 = { invite: tmp4, step: selectedCharacterId(found[9])(data), type: require("discord_common/AnalyticsUtils").ImpressionTypes.MODAL };
  const tmp3Result = selectedCharacterId(found[8]);
  tmp3Result(obj2);
  [selectedCharacterId, tmp12] = react.useState(null);
  found = undefined;
  if (data != null) {
    found = data.find((id) => id.id === first);
  }
  let tmp14 = null;
  if (null != tmp4) {
    const obj3 = { children: items1 };
    const ModalScreen = tmp(tmp2[11]).ModalScreen;
    const obj4 = { children: closure_7(Stack, obj5) };
    const ModalContent = tmp(tmp2[12]).ModalContent;
    obj5 = { spacing: selectedCharacterId(found[14]).space.PX_48, children: items };
    Stack = tmp(tmp2[13]).Stack;
    const obj6 = { invite: tmp4 };
    items = [closure_6(selectedCharacterId(found[15]), obj6), ];
    const obj7 = { characters: data, selectedCharacterId, onSelect: tmp12, displayNoun: tmp5Result.displayNoun };
    items[1] = closure_6(selectedCharacterId(found[16]), obj7);
    items1 = [closure_6(ModalContent, obj4), ];
    const obj8 = { children: closure_6(Button, obj9) };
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
    items1[1] = closure_6(ModalFooter, obj8);
    tmp14 = closure_7(ModalScreen, obj3);
  }
  return tmp14;
}
