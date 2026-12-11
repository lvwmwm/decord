// Module ID: 12379
// Function ID: 12380
// Name: GameOrganizationJoinActionSheet
// Dependencies: [19, 17, 2171, 1389, 11567, 21, 5242, 575, 12340, 12341, 12190, 504, 12333, 7669, 12380, 5671, 12334, 12342, 1266, 7652, 7651, 10800, 1113, 2685, 12191, 5761, 7676, 2158, 1188, 5776, 9509, 2]
// Exports: default

// Module 12379 (GameOrganizationJoinActionSheet)
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal" /* 12334 */;
import prefetchGameOrganizationAccountLinkStateDefault from "prefetchGameOrganizationAccountLinkState" /* 12380 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import UserStore from "UserStore" /* 1389 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let size;
let unpackModuleId;
({ ActivityIndicator: closure_4, View: hasOwnProperty } = react_native);
({ GameOrganizationInviteJoinImpressionSteps: metroImportAll, GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: c9 } = GameOrganizationInviteConstants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { loading: obj2, linkDots: obj3, linkDot: size };
obj2 = { paddingVertical: nativeDefault.space.PX_32 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
size = { width: 7, height: 7, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_MUTED };
let closure_12 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx");

export default function GameOrganizationJoinActionSheet(code) {
  let Button;
  let ExperimentalGameControllerLinkIcon;
  let LINK_ACCOUNT;
  let Stack;
  let a1DdcF;
  let currentUser;
  let formatToPlainString;
  let formatToPlainString2Result;
  let intl2;
  let intl3;
  let intl4;
  let items5;
  let items6;
  let obj13;
  let obj14;
  let obj15;
  let obj16;
  let obj20;
  let obj6;
  let tmp12Result3;
  let tmp12Result4;
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id2;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp = closure_12();
  const tmp4 = analyticsLocations(id2[8])(code);
  let id;
  const tmp5 = analyticsLocations(id2[9]);
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  let id1;
  const tmp5Result = tmp5(id);
  const tmp2Result = analyticsLocations(id2[10]);
  if (tmp4 != null) {
    id1 = tmp4.application.id;
  }
  const tmp2ResultResult = tmp2Result(id1);
  id2 = undefined;
  if (tmp4 != null) {
    id2 = tmp4.application.id;
  }
  let obj = code(tmp3[11]);
  const items = [ApplicationStore];
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStore.getApplication(id2));
  let obj2 = code(tmp3[11]);
  const items1 = [UserStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj4 = code(id2[12]);
  gameOrganizationAccountLinkStatus = obj4.useGameOrganizationAccountLinkStatus(id2);
  startAuthorization = tmp2(tmp3[13])(stateFromStores).startAuthorization;
  const items2 = [code];
  const effect = gameOrganizationAccountLinkStatus.useEffect(() => {
    prefetchGameOrganizationAccountLinkStateDefault(code);
  }, items2);
  const items3 = [gameOrganizationAccountLinkStatus, code];
  const effect1 = gameOrganizationAccountLinkStatus.useEffect(() => {
    if ("linked" === gameOrganizationAccountLinkStatus) {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(React4);
      openGameOrganizationJoinModalDefault(code);
    }
  }, items3);
  const items4 = [analyticsLocations, startAuthorization, code];
  const callback = gameOrganizationAccountLinkStatus.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(React4);
    const obj2 = {
      analyticsLocations,
      onSuccess() {
        return analyticsLocations(id2[16])(code);
      }
    };
    startAuthorization(obj2);
  }, items4);
  if ("needs_link" === gameOrganizationAccountLinkStatus) {
    LINK_ACCOUNT = constants.LINK_ACCOUNT;
  } else {
    LINK_ACCOUNT = null;
    const tmp18 = "error" !== gameOrganizationAccountLinkStatus && "link_unavailable" !== gameOrganizationAccountLinkStatus;
    if (!tmp18) {
      LINK_ACCOUNT = constants.LINK_UNAVAILABLE;
    }
  }
  const obj3 = { invite: tmp4, step: LINK_ACCOUNT, type: code(id2[18]).ImpressionTypes.HALFSHEET, accountLinkRequired: true };
  const tmp2Result3 = analyticsLocations(id2[17]);
  tmp2Result3(obj3);
  if (null == tmp4) {
    return null;
  } else {
    if ("loading" !== gameOrganizationAccountLinkStatus) {
      if ("linked" !== gameOrganizationAccountLinkStatus) {
        if ("error" !== gameOrganizationAccountLinkStatus) {
          if ("link_unavailable" !== gameOrganizationAccountLinkStatus) {
            if ("needs_link" === gameOrganizationAccountLinkStatus) {
              const displayNoun = tmp5Result.displayNoun;
              const obj5 = { header: closure_10(code(id2[20]).BottomSheetTitleHeader, { title: null }), illustration: closure_11(Stack, obj6), title: formatToPlainString(a1DdcF, obj13), description: intl2.formatToPlainString(analyticsLocations(id2[23])["xd+PSv"], obj14), actions: closure_10(Button, obj15) };
              const PromoSheet = tmp12(tmp3[21]).PromoSheet;
              obj6 = { direction: "horizontal", justify: "center", align: "center", spacing: analyticsLocations(id2[7]).space.PX_10, children: items5 };
              Stack = tmp12(tmp3[25]).Stack;
              let tmp27 = stateFromStores;
              const tmp2Result4 = analyticsLocations(id2[26]);
              if (null != tmp2ResultResult) {
                tmp27 = stateFromStores;
                const tmp12Result = code(id2[27]);
                if (tmp12Result.hasGameMediaRef(tmp2ResultResult.icon)) {
                  tmp27 = tmp2ResultResult;
                }
              }
              const obj7 = { game: tmp27, size: code(id2[26]).GameIconSizes.LARGE };
              items5 = [closure_10(tmp2Result4, obj7), , ];
              const obj8 = { style: tmp.linkDots, children: items6 };
              const obj9 = { style: tmp.linkDot };
              items6 = [closure_10(closure_5, obj9), , ];
              const obj10 = { style: tmp.linkDot };
              items6[1] = closure_10(closure_5, obj10);
              const obj11 = { style: tmp.linkDot };
              items6[2] = closure_10(closure_5, obj11);
              items5[1] = closure_11(closure_5, obj8);
              let avatarSource;
              const Avatar = tmp12(tmp3[28]).Avatar;
              if (stateFromStores1 != null) {
                avatarSource = stateFromStores1.getAvatarSource(undefined);
              }
              if (avatarSource == null) {
                avatarSource = null;
              }
              const obj12 = { source: avatarSource, size: code(id2[28]).AvatarSizes.XXLARGE };
              items5[2] = closure_10(Avatar, obj12);
              const intl = tmp12(tmp3[22]).intl;
              formatToPlainString = intl.formatToPlainString;
              obj13 = { gameName: tmp12Result3.getGameOrganizationGameName(tmp4.application, tmp2ResultResult), displayNoun };
              a1DdcF = tmp2(tmp3[23]).a1DdcF;
              tmp12Result3 = code(id2[24]);
              intl2 = tmp12(tmp3[22]).intl;
              obj14 = { displayNoun };
              obj15 = { text: intl3.string(analyticsLocations(id2[23]).qD9GKX), icon: closure_10(ExperimentalGameControllerLinkIcon, obj16), iconPosition: "start", size: "lg", onPress: callback };
              Button = tmp12(tmp3[29]).Button;
              intl3 = tmp12(tmp3[22]).intl;
              obj16 = { size: "sm", color: analyticsLocations(id2[7]).colors.WHITE };
              ExperimentalGameControllerLinkIcon = tmp12(tmp3[30]).ExperimentalGameControllerLinkIcon;
              return closure_10(PromoSheet, obj5);
            }
          }
        }
        const obj17 = { header: closure_10(code(id2[20]).BottomSheetTitleHeader, { title: null }), title: intl4.string(code(id2[22]).t.R0RpRX), description: formatToPlainString2Result };
        const PromoSheet2 = tmp12(tmp3[21]).PromoSheet;
        intl4 = tmp12(tmp3[22]).intl;
        formatToPlainString2Result = undefined;
        const tmp30 = closure_10;
        if ("link_unavailable" === gameOrganizationAccountLinkStatus) {
          const intl5 = tmp12(tmp3[22]).intl;
          const formatToPlainString2 = intl5.formatToPlainString;
          const obj18 = { gameName: tmp12Result4.getGameOrganizationGameName(tmp4.application, tmp2ResultResult) };
          const yoPvEj = tmp2(tmp3[23]).yoPvEj;
          tmp12Result4 = code(id2[24]);
          formatToPlainString2Result = formatToPlainString2(yoPvEj, obj18);
        }
        return tmp30(PromoSheet2, obj17);
      }
    }
    const obj19 = { startExpanded: true, header: closure_10(code(id2[20]).BottomSheetTitleHeader, { title: null }), children: closure_10(startAuthorization, obj20) };
    const BottomSheet = tmp12(tmp3[19]).BottomSheet;
    obj20 = { style: tmp.loading };
    return closure_10(BottomSheet, obj19);
  }
};
