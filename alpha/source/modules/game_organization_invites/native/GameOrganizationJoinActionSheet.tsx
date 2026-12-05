// Module ID: 12185
// Function ID: 12186
// Name: GameOrganizationJoinActionSheet
// Dependencies: [19, 17, 2169, 1389, 11401, 21, 5218, 575, 12147, 504, 12140, 7639, 12186, 5645, 12141, 12148, 1266, 7622, 7621, 10646, 1113, 2708, 5735, 7646, 7879, 1188, 5750, 9465, 2]
// Exports: default

// Module 12185 (GameOrganizationJoinActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal" /* 12141 */;
import prefetchGameOrganizationAccountLinkStateDefault from "prefetchGameOrganizationAccountLinkState" /* 12186 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
import UserStore from "UserStore" /* 1389 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11401 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
const ActivityIndicator = react_native.ActivityIndicator;
({ GameOrganizationInviteJoinImpressionSteps: metroImportDefault, GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: metroImportAll } = GameOrganizationInviteConstants);
({ jsx: c9, jsxs: c10 } = Fragment);
let obj = { loading: obj2 };
obj2 = { paddingVertical: nativeDefault.space.PX_32 };
let closure_11 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx");

export default function GameOrganizationJoinActionSheet(code) {
  let Button;
  let ExperimentalGameControllerLinkIcon;
  let LINK_ACCOUNT;
  let Stack;
  let currentUser;
  let formatToPlainStringResult;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items5;
  let obj10;
  let obj11;
  let obj12;
  let obj13;
  let obj17;
  let obj6;
  let tmp19;
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp = closure_11();
  const tmp4 = analyticsLocations(id[8])(code);
  id = undefined;
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  let obj = code(tmp3[9]);
  const items = [ApplicationStore];
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStore.getApplication(id));
  let obj2 = code(tmp3[9]);
  const items1 = [UserStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj4 = code(id[10]);
  gameOrganizationAccountLinkStatus = obj4.useGameOrganizationAccountLinkStatus(id);
  startAuthorization = tmp2(tmp3[11])(stateFromStores).startAuthorization;
  const items2 = [code];
  const effect = gameOrganizationAccountLinkStatus.useEffect(() => {
    prefetchGameOrganizationAccountLinkStateDefault(code);
  }, items2);
  const items3 = [gameOrganizationAccountLinkStatus, code];
  const effect1 = gameOrganizationAccountLinkStatus.useEffect(() => {
    if ("linked" === gameOrganizationAccountLinkStatus) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(metroImportAll);
      openGameOrganizationJoinModalDefault(code);
    }
  }, items3);
  const items4 = [analyticsLocations, startAuthorization, code];
  const callback = gameOrganizationAccountLinkStatus.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(metroImportAll);
    const obj2 = {
      analyticsLocations,
      onSuccess() {
        return analyticsLocations(id[14])(code);
      }
    };
    startAuthorization(obj2);
  }, items4);
  if ("needs_link" === gameOrganizationAccountLinkStatus) {
    LINK_ACCOUNT = constants.LINK_ACCOUNT;
  } else {
    LINK_ACCOUNT = null;
    const tmp12 = "error" !== gameOrganizationAccountLinkStatus && "link_unavailable" !== gameOrganizationAccountLinkStatus;
    if (!tmp12) {
      LINK_ACCOUNT = constants.LINK_UNAVAILABLE;
    }
  }
  const obj3 = { invite: tmp4, step: LINK_ACCOUNT, type: code(id[16]).ImpressionTypes.HALFSHEET, accountLinkRequired: true };
  const tmp2Result = analyticsLocations(id[15]);
  tmp2Result(obj3);
  if (null == tmp4) {
    return null;
  } else {
    if ("loading" !== gameOrganizationAccountLinkStatus) {
      if ("linked" !== gameOrganizationAccountLinkStatus) {
        if ("error" !== gameOrganizationAccountLinkStatus) {
          if ("link_unavailable" !== gameOrganizationAccountLinkStatus) {
            if ("needs_link" === gameOrganizationAccountLinkStatus) {
              let str3 = tmp4.displayNoun;
              if (str3 == null) {
                str3 = "other";
              }
              const obj5 = { header: closure_9(code(id[18]).BottomSheetTitleHeader, { title: null }), illustration: tmp19(Stack, obj6), title: intl.formatToPlainString(analyticsLocations(id[21]).a1DdcF, obj10), description: intl2.formatToPlainString(analyticsLocations(id[21])["xd+PSv"], obj11), actions: closure_9(Button, obj12) };
              const PromoSheet = tmp6(tmp3[19]).PromoSheet;
              obj6 = { direction: "horizontal", justify: "center", align: "center", spacing: analyticsLocations(id[7]).space.PX_16, children: items5 };
              Stack = tmp6(tmp3[22]).Stack;
              const obj7 = { game: stateFromStores, size: code(id[23]).GameIconSizes.LARGE };
              const tmp2Result2 = analyticsLocations(id[23]);
              items5 = [closure_9(tmp2Result2, obj7), , ];
              const obj8 = { size: "md", color: analyticsLocations(id[7]).colors.INTERACTIVE_TEXT_DEFAULT };
              const MoreHorizontalIcon = tmp6(tmp3[24]).MoreHorizontalIcon;
              items5[1] = closure_9(MoreHorizontalIcon, obj8);
              let avatarSource;
              const Avatar = tmp6(tmp3[25]).Avatar;
              tmp19 = closure_10;
              if (stateFromStores1 != null) {
                avatarSource = stateFromStores1.getAvatarSource(undefined);
              }
              if (avatarSource == null) {
                avatarSource = null;
              }
              const obj9 = { source: avatarSource, size: code(id[25]).AvatarSizes.XXLARGE };
              items5[2] = closure_9(Avatar, obj9);
              intl = tmp6(tmp3[20]).intl;
              obj10 = { gameName: tmp4.application.name, displayNoun: str3 };
              intl2 = tmp6(tmp3[20]).intl;
              obj11 = { displayNoun: str3 };
              obj12 = { text: intl3.string(analyticsLocations(id[21]).qD9GKX), icon: closure_9(ExperimentalGameControllerLinkIcon, obj13), iconPosition: "start", size: "lg", onPress: callback };
              Button = tmp6(tmp3[26]).Button;
              intl3 = tmp6(tmp3[20]).intl;
              obj13 = { size: "sm", color: analyticsLocations(id[7]).colors.WHITE };
              ExperimentalGameControllerLinkIcon = tmp6(tmp3[27]).ExperimentalGameControllerLinkIcon;
              return closure_9(PromoSheet, obj5);
            }
          }
        }
        const obj14 = { header: closure_9(code(id[18]).BottomSheetTitleHeader, { title: null }), title: intl4.string(code(id[20]).t.R0RpRX), description: formatToPlainStringResult };
        const PromoSheet2 = tmp6(tmp3[19]).PromoSheet;
        intl4 = tmp6(tmp3[20]).intl;
        formatToPlainStringResult = undefined;
        const tmp22 = closure_9;
        if ("link_unavailable" === gameOrganizationAccountLinkStatus) {
          const intl5 = tmp6(tmp3[20]).intl;
          const obj15 = { gameName: tmp4.application.name };
          formatToPlainStringResult = intl5.formatToPlainString(tmp2(tmp3[21]).yoPvEj, obj15);
        }
        return tmp22(PromoSheet2, obj14);
      }
    }
    const obj16 = { startExpanded: true, header: closure_9(code(id[18]).BottomSheetTitleHeader, { title: null }), children: closure_9(startAuthorization, obj17) };
    const BottomSheet = tmp6(tmp3[17]).BottomSheet;
    obj17 = { style: tmp.loading };
    return closure_9(BottomSheet, obj16);
  }
};
