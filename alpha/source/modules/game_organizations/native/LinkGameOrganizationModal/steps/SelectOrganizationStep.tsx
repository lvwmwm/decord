// Module ID: 20999
// Function ID: 21000
// Name: SelectOrganizationStep
// Dependencies: [19, 20991, 21, 1508, 12660, 8115, 8117, 5826, 575, 20996, 1114, 2708, 21000, 12668, 5841, 21003, 2]
// Exports: SelectOrganizationStep

// Module 20999 (SelectOrganizationStep)
import nativeDefault from "native" /* 575 */;
import _modDef2708 from "module_2708" /* 2708 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12660 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20991 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20996 */;
import LinkableGameOrganizationListDefault from "LinkableGameOrganizationList" /* 21000 */;
import getLinkGameOrganizationSteps from "getLinkGameOrganizationSteps" /* 21003 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let importDefault;

let closure_4;
let hasOwnProperty;
const LinkGameOrganizationStep = GameOrganizationsConstants.LinkGameOrganizationStep;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectOrganizationStep.tsx");

export function SelectOrganizationStep(arg0) {
  let Button;
  let game;
  let gameOrganizations;
  let id;
  let intl;
  let intl2;
  let intl3;
  let items;
  let items1;
  let obj4;
  let obj9;
  let onSelectGameOrganization;
  let selectedGameOrganization;
  ({ game, selectedGameOrganization } = arg0);
  const tmp = selectedGameOrganization;
  ({ gameOrganizations, onSelectGameOrganization } = arg0);
  let obj = selectedGameOrganization(1508);
  importDefault = obj.useNavigation();
  const tmp3 = useGameOrganizationApplicationConfigDefault;
  const displayNoun = tmp3(game.getOfficialApplicationId()).displayNoun;
  const ModalScreen = selectedGameOrganization(8115).ModalScreen;
  const ModalContent = selectedGameOrganization(8117).ModalContent;
  const obj2 = { spacing: nativeDefault.space.PX_32, children: items };
  const Stack = selectedGameOrganization(5826).Stack;
  const obj3 = { title: intl.formatToPlainString(_modDef2708.GdDUCS, { displayNoun }), subtitle: intl2.formatToPlainString(_modDef2708.mI9ID5, obj4) };
  const tmp6 = LinkGameOrganizationStepHeaderDefault;
  intl = selectedGameOrganization(1114).intl;
  intl2 = selectedGameOrganization(1114).intl;
  obj4 = { displayNoun, gameName: game.name };
  items = [closure_4(tmp6, obj3), ];
  const obj5 = { gameOrganizations, selectedGameOrganizationId: id, onSelect: onSelectGameOrganization, displayNoun };
  id = undefined;
  const tmp7 = LinkableGameOrganizationListDefault;
  if (selectedGameOrganization != null) {
    id = selectedGameOrganization.id;
  }
  if (id == null) {
    id = null;
  }
  const obj6 = { children: items1 };
  const obj7 = { children: closure_5(Stack, obj2) };
  items[1] = closure_4(tmp7, obj5);
  items1 = [tmp5(ModalContent, obj7), ];
  const obj8 = { children: closure_4(Button, obj9) };
  const ModalFooter = tmp(12668).ModalFooter;
  obj9 = {
    text: intl3.string(tmp(1114).t["3PatSz"]),
    size: "lg",
    disabled: null == selectedGameOrganization,
    onPress() {
      if (null != selectedGameOrganization) {
        const navigate = navigation.navigate;
        const obj = getLinkGameOrganizationSteps;
        if (obj.hasSelectChannelsStep(tmp)) {
          navigate(LinkGameOrganizationStep.SELECT_CHANNELS);
        } else {
          navigate(LinkGameOrganizationStep.REVIEW);
        }
      }
    }
  };
  Button = tmp(5841).Button;
  intl3 = tmp(1114).intl;
  items1[1] = closure_4(ModalFooter, obj8);
  return closure_5(ModalScreen, obj6);
}
