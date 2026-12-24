// Module ID: 12796
// Function ID: 12797
// Name: GameOrganizationJoinOutcomeModal
// Dependencies: [19, 17, 12014, 21, 5398, 5973, 12797, 8217, 8219, 5924, 575, 12798, 5925, 12802, 12793, 5939, 12782, 12784, 1267, 7534, 7050, 12629, 2]
// Exports: default

// Module 12796 (GameOrganizationJoinOutcomeModal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5924 */;
import Text_Text from "Text/Text" /* 5925 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import NavigatorHeader from "NavigatorHeader" /* 7050 */;
import ModalScreen2 from "ModalScreen" /* 8217 */;
import ModalContent2 from "ModalContent" /* 8219 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12782 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12784 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 12797 */;
import HighFiveSpotIllustration from "HighFiveSpotIllustration" /* 12798 */;
import react from "react" /* 19 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let importDefault;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp2;
const GameOrganizationJoinOutcomeChecklistDefault = tmp2(12802);
function closeGameOrganizationJoinOutcomeModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(hasOwnProperty);
}
function GameOrganizationJoinOutcomeScreen(arg0) {
  let code;
  let cta;
  let isWaitingForGuild;
  let items;
  let items1;
  let items2;
  let obj9;
  let result;
  let rows;
  ({ code, result } = arg0);
  const tmp = closure_9();
  const tmp4 = useGameOrganizationJoinOutcomeDefault(code, result, closeGameOrganizationJoinOutcomeModal);
  ({ rows, cta, isWaitingForGuild } = tmp4);
  const title = tmp4.title;
  const ModalScreen = ModalScreen2.ModalScreen;
  const ModalContent = ModalContent2.ModalContent;
  const obj = { spacing: nativeDefault.space.PX_48, children: items };
  const Stack = Stack_Stack.Stack;
  items = [, ];
  const obj2 = { style: tmp.graphic, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: metroRequire(HighFiveSpotIllustration.HighFiveSpotIllustration, { height: 140 }) };
  items[0] = metroRequire(View, obj2);
  const obj3 = { spacing: nativeDefault.space.PX_24, children: items1 };
  const Stack2 = Stack_Stack.Stack;
  items1 = [, ];
  const obj4 = { variant: "heading-xl/semibold", style: tmp.text, accessibilityRole: "header", children: title };
  items1[0] = metroRequire(Text_Text.Text, obj4);
  let tmp7Result = null;
  if (null != rows) {
    const obj5 = { rows };
    tmp7Result = tmp7(GameOrganizationJoinOutcomeChecklistDefault, obj5);
  }
  const obj6 = { children: items2 };
  items1[1] = tmp7Result;
  const obj7 = { children: metroImportDefault(Stack, obj) };
  items[1] = metroImportDefault(Stack2, obj3);
  items2 = [metroRequire(ModalContent, obj7), ];
  const obj8 = { children: metroRequire(components_Button_Button.Button, obj9) };
  const ModalFooter = tmp6(12793).ModalFooter;
  obj9 = { text: cta.text, size: "lg", onPress: cta.action, disabled: isWaitingForGuild, loading: isWaitingForGuild };
  items2[1] = metroRequire(ModalFooter, obj8);
  return metroImportDefault(ModalScreen, obj6);
}
const View = react_native.View;
({ GameOrganizationInviteJoinImpressionSteps: closure_4, GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY: hasOwnProperty } = GameOrganizationInviteConstants);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const constants2 = { OUTCOME: "OUTCOME" };
let closure_9 = createStyles.createStyles({ graphic: { alignItems: "center" }, text: { textAlign: "center" } });
let result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinOutcomeModal.tsx");

export default function GameOrganizationJoinOutcomeModal(code) {
  code = code.code;
  const result = code.result;
  importDefault = result;
  let obj = { invite: useResolvedGameOrganizationInviteDefault(code), step: constants.OUTCOME, type: code(1267).ImpressionTypes.MODAL, result };
  useResolvedGameOrganizationInviteDefault(code);
  const tmp2 = useTrackGameOrganizationInviteJoinImpressionDefault;
  tmp2(obj);
  let obj2 = code(7534);
  const items = [code, result];
  const navigatorScreens = obj2.useNavigatorScreens(() => {
    let obj3;
    let obj = {};
    const OUTCOME = constants.OUTCOME;
    const obj2 = {
      headerLeft: obj3.getHeaderCloseButton(closeGameOrganizationJoinOutcomeModal),
      headerTitle() {
        return null;
      },
      render() {
        const obj = { code, result };
        return closure_2_6(GameOrganizationJoinOutcomeScreen, obj);
      }
    };
    obj[OUTCOME] = obj2;
    obj3 = NavigatorHeader;
    return obj;
  }, items);
  let obj3 = { screens: navigatorScreens, initialRouteName: constants2.OUTCOME, gradientColor: "purple" };
  return closure_6(code(12629).Modal, obj3);
};
