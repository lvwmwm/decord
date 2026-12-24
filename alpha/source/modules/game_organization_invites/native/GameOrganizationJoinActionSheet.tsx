// Module ID: 12823
// Function ID: 12824
// Name: GameOrganizationJoinActionSheet
// Dependencies: [19, 17, 2174, 12014, 21, 5398, 575, 12782, 12783, 12674, 504, 12775, 7837, 12824, 5834, 12776, 12784, 1267, 7818, 7817, 12825, 12675, 12826, 2]
// Exports: default

// Module 12823 (GameOrganizationJoinActionSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal" /* 12776 */;
import prefetchGameOrganizationAccountLinkStateDefault from "prefetchGameOrganizationAccountLinkState" /* 12824 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
const ActivityIndicator = react_native.ActivityIndicator;
({ GameOrganizationInviteJoinImpressionSteps: metroRequire, GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: metroImportDefault } = GameOrganizationInviteConstants);
const jsx = Fragment.jsx;
let obj = { loading: obj2 };
obj2 = { paddingVertical: nativeDefault.space.PX_32 };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx");

export default function GameOrganizationJoinActionSheet(code) {
  let LINK_ACCOUNT;
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id2;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp = closure_9();
  const tmp4 = analyticsLocations(id2[7])(code);
  let id;
  const tmp5 = analyticsLocations(id2[8]);
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  let id1;
  const tmp5Result = tmp5(id);
  const tmp2Result = analyticsLocations(id2[9]);
  if (tmp4 != null) {
    id1 = tmp4.application.id;
  }
  const tmp2ResultResult = tmp2Result(id1);
  id2 = undefined;
  if (tmp4 != null) {
    id2 = tmp4.application.id;
  }
  let obj = code(tmp3[10]);
  const items = [ApplicationStore];
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStore.getApplication(id2));
  let obj2 = code(tmp3[11]);
  gameOrganizationAccountLinkStatus = obj2.useGameOrganizationAccountLinkStatus(id2);
  startAuthorization = tmp2(tmp3[12])(stateFromStores).startAuthorization;
  const items1 = [code];
  const effect = gameOrganizationAccountLinkStatus.useEffect(() => {
    prefetchGameOrganizationAccountLinkStateDefault(code);
  }, items1);
  const items2 = [gameOrganizationAccountLinkStatus, code];
  const effect1 = gameOrganizationAccountLinkStatus.useEffect(() => {
    if ("linked" === gameOrganizationAccountLinkStatus) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(metroImportDefault);
      openGameOrganizationJoinModalDefault(code);
    }
  }, items2);
  const items3 = [analyticsLocations, startAuthorization, code];
  const callback = gameOrganizationAccountLinkStatus.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(metroImportDefault);
    const obj2 = {
      analyticsLocations,
      onSuccess() {
        return analyticsLocations(id2[15])(code);
      }
    };
    startAuthorization(obj2);
  }, items3);
  if ("needs_link" === gameOrganizationAccountLinkStatus) {
    LINK_ACCOUNT = constants.LINK_ACCOUNT;
  } else {
    LINK_ACCOUNT = null;
    const tmp18 = "error" !== gameOrganizationAccountLinkStatus && "link_unavailable" !== gameOrganizationAccountLinkStatus;
    if (!tmp18) {
      LINK_ACCOUNT = constants.LINK_UNAVAILABLE;
    }
  }
  const obj3 = { invite: tmp4, step: LINK_ACCOUNT, type: code(id2[17]).ImpressionTypes.HALFSHEET, accountLinkRequired: true };
  const tmp2Result4 = analyticsLocations(id2[16]);
  tmp2Result4(obj3);
  if (null == tmp4) {
    return null;
  } else {
    if ("loading" !== gameOrganizationAccountLinkStatus) {
      if ("linked" !== gameOrganizationAccountLinkStatus) {
        if ("error" !== gameOrganizationAccountLinkStatus) {
          if ("link_unavailable" !== gameOrganizationAccountLinkStatus) {
            if ("needs_link" === gameOrganizationAccountLinkStatus) {
              analyticsLocations(id2[22]);
              const tmp12Result = code(id2[21]);
              return <tmp2Result5 application={stateFromStores} game={tmp2ResultResult} gameName={tmp12Result.getGameOrganizationGameName(tmp4.application, tmp2ResultResult)} displayNoun={tmp5Result.displayNoun} onLinkAccount={callback} />;
            }
          }
        }
        analyticsLocations(id2[20]);
        const tmp12Result2 = code(id2[21]);
        return <tmp2Result6 gameName={tmp12Result2.getGameOrganizationGameName(tmp4.application, tmp2ResultResult)} status={gameOrganizationAccountLinkStatus} />;
      }
    }
    const BottomSheet = tmp12(tmp3[18]).BottomSheet;
    return <BottomSheet startExpanded header={null}>{null}</BottomSheet>;
  }
};
