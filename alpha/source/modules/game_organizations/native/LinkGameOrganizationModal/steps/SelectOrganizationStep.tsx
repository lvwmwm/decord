// Module ID: 20986
// Function ID: 20987
// Name: SelectOrganizationStep
// Dependencies: [19, 20978, 21, 1508, 12500, 8128, 8130, 5845, 575, 20983, 1114, 2698, 8183, 5999, 20987, 12508, 5860, 20990, 2]
// Exports: SelectOrganizationStep

// Module 20986 (SelectOrganizationStep)
import nativeDefault from "native" /* 575 */;
import _modDef2698 from "module_2698" /* 2698 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12500 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import LinkGameOrganizationStepHeaderDefault from "LinkGameOrganizationStepHeader" /* 20983 */;
import LinkableGameOrganizationListDefault from "LinkableGameOrganizationList" /* 20987 */;
import getLinkGameOrganizationSteps from "getLinkGameOrganizationSteps" /* 20990 */;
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
  let error;
  let formatToPlainStringResult;
  let game;
  let gameOrganizations;
  let id;
  let intl;
  let intl4;
  let items;
  let items1;
  let obj10;
  let onSelectGameOrganization;
  let selectedGameOrganization;
  let tmp6Result;
  ({ game, error, selectedGameOrganization } = arg0);
  const tmp = selectedGameOrganization;
  ({ gameOrganizations, onSelectGameOrganization } = arg0);
  let obj = selectedGameOrganization(1508);
  importDefault = obj.useNavigation();
  const tmp4 = useGameOrganizationApplicationConfigDefault;
  const displayNoun = tmp4(game.getOfficialApplicationId()).displayNoun;
  const ModalScreen = selectedGameOrganization(8128).ModalScreen;
  const ModalContent = selectedGameOrganization(8130).ModalContent;
  const obj2 = { spacing: nativeDefault.space.PX_32, children: items };
  const Stack = selectedGameOrganization(5845).Stack;
  const obj3 = { title: intl.formatToPlainString(_modDef2698.GdDUCS, { displayNoun }), subtitle: formatToPlainStringResult };
  const tmp7 = LinkGameOrganizationStepHeaderDefault;
  intl = selectedGameOrganization(1114).intl;
  formatToPlainStringResult = undefined;
  if (null == error) {
    const intl2 = tmp(1114).intl;
    const obj4 = { displayNoun, gameName: game.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp3(2698).mI9ID5, obj4);
  }
  items = [closure_4(tmp7, obj3), ];
  if (null != error) {
    let anyErrorMessage;
    const InlineNotice = tmp(8183).InlineNotice;
    if (error instanceof tmp(5999).APIError) {
      anyErrorMessage = error.getAnyErrorMessage();
    } else {
      const intl3 = tmp(1114).intl;
      anyErrorMessage = intl3.string(tmp(1114).t["rTU7/z"]);
    }
    const obj5 = { type: "critical", role: "alert", message: anyErrorMessage };
    tmp6Result = tmp6(InlineNotice, obj5);
  } else {
    const obj6 = { gameOrganizations, selectedGameOrganizationId: id, onSelect: onSelectGameOrganization, displayNoun };
    id = undefined;
    const tmp3Result = LinkableGameOrganizationListDefault;
    if (selectedGameOrganization != null) {
      id = selectedGameOrganization.id;
    }
    if (id == null) {
      id = null;
    }
    tmp6Result = tmp6(tmp3Result, obj6);
  }
  const obj7 = { children: items1 };
  items[1] = tmp6Result;
  items1 = [, ];
  const obj8 = { children: closure_5(Stack, obj2) };
  items1[0] = closure_4(ModalContent, obj8);
  const obj9 = { children: closure_4(Button, obj10) };
  const ModalFooter = tmp(12508).ModalFooter;
  obj10 = {
    text: intl4.string(tmp(1114).t["3PatSz"]),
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
  Button = tmp(5860).Button;
  intl4 = tmp(1114).intl;
  items1[1] = closure_4(ModalFooter, obj9);
  return closure_5(ModalScreen, obj7);
}
