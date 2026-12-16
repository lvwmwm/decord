// Module ID: 12248
// Function ID: 12249
// Name: GameOrganizationJoinOutcomeModal
// Dependencies: [19, 17, 11490, 21, 5188, 5757, 12249, 7985, 7987, 5709, 575, 12250, 5710, 12254, 12245, 5724, 12237, 12238, 1266, 7314, 6830, 12046, 2]
// Exports: default

// Module 12248 (GameOrganizationJoinOutcomeModal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5709 */;
import Text_Text from "Text/Text" /* 5710 */;
import components_Button_Button from "components/Button/Button" /* 5724 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import NavigatorHeader from "NavigatorHeader" /* 6830 */;
import ModalScreen2 from "ModalScreen" /* 7985 */;
import ModalContent2 from "ModalContent" /* 7987 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12237 */;
import useTrackGameOrganizationInviteJoinImpressionDefault from "useTrackGameOrganizationInviteJoinImpression" /* 12238 */;
import useGameOrganizationJoinOutcomeDefault from "useGameOrganizationJoinOutcome" /* 12249 */;
import HighFiveSpotIllustration from "HighFiveSpotIllustration" /* 12250 */;
import react from "react" /* 19 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11490 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let importDefault;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp2;
const GameOrganizationJoinOutcomeChecklistDefault = tmp2(12254);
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
  const ModalFooter = tmp6(12245).ModalFooter;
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
  let obj = { invite: useResolvedGameOrganizationInviteDefault(code), step: constants.OUTCOME, type: code(1266).ImpressionTypes.MODAL };
  useResolvedGameOrganizationInviteDefault(code);
  const tmp2 = useTrackGameOrganizationInviteJoinImpressionDefault;
  tmp2(obj);
  let obj2 = code(7314);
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
  return closure_6(code(12046).Modal, obj3);
};
