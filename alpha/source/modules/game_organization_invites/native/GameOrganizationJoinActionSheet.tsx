// Module ID: 12319
// Function ID: 12320
// Name: GameOrganizationJoinActionSheet
// Dependencies: [19, 17, 2171, 1389, 11517, 21, 5204, 575, 12280, 12281, 504, 12273, 7630, 12320, 5634, 12274, 12282, 1266, 7613, 7612, 10755, 1113, 2681, 5724, 7637, 1188, 5739, 9462, 2]
// Exports: default

// Module 12319 (GameOrganizationJoinActionSheet)
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal" /* 12274 */;
import prefetchGameOrganizationAccountLinkStateDefault from "prefetchGameOrganizationAccountLinkState" /* 12320 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import UserStore from "UserStore" /* 1389 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11517 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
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
  let currentUser;
  let formatToPlainStringResult;
  let intl;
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
  let tmp22;
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id1;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp = closure_12();
  const tmp4 = analyticsLocations(id1[8])(code);
  let id;
  const tmp5 = analyticsLocations(id1[9]);
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  id1 = undefined;
  const tmp5Result = tmp5(id);
  if (tmp4 != null) {
    id1 = tmp4.application.id;
  }
  let obj = code(tmp3[10]);
  const items = [ApplicationStore];
  const stateFromStores = obj.useStateFromStores(items, () => ApplicationStore.getApplication(id1));
  let obj2 = code(tmp3[10]);
  const items1 = [UserStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj4 = code(id1[11]);
  gameOrganizationAccountLinkStatus = obj4.useGameOrganizationAccountLinkStatus(id1);
  startAuthorization = tmp2(tmp3[12])(stateFromStores).startAuthorization;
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
        return analyticsLocations(id1[15])(code);
      }
    };
    startAuthorization(obj2);
  }, items4);
  if ("needs_link" === gameOrganizationAccountLinkStatus) {
    LINK_ACCOUNT = constants.LINK_ACCOUNT;
  } else {
    LINK_ACCOUNT = null;
    const tmp15 = "error" !== gameOrganizationAccountLinkStatus && "link_unavailable" !== gameOrganizationAccountLinkStatus;
    if (!tmp15) {
      LINK_ACCOUNT = constants.LINK_UNAVAILABLE;
    }
  }
  const obj3 = { invite: tmp4, step: LINK_ACCOUNT, type: code(id1[17]).ImpressionTypes.HALFSHEET, accountLinkRequired: true };
  const tmp2Result = analyticsLocations(id1[16]);
  tmp2Result(obj3);
  if (null == tmp4) {
    return null;
  } else {
    if ("loading" !== gameOrganizationAccountLinkStatus) {
      if ("linked" !== gameOrganizationAccountLinkStatus) {
        if ("error" !== gameOrganizationAccountLinkStatus) {
          if ("link_unavailable" !== gameOrganizationAccountLinkStatus) {
            if ("needs_link" === gameOrganizationAccountLinkStatus) {
              const displayNoun = tmp5Result.displayNoun;
              const obj5 = { header: closure_10(code(id1[19]).BottomSheetTitleHeader, { title: null }), illustration: tmp22(Stack, obj6), title: intl.formatToPlainString(analyticsLocations(id1[22]).a1DdcF, obj13), description: intl2.formatToPlainString(analyticsLocations(id1[22])["xd+PSv"], obj14), actions: closure_10(Button, obj15) };
              const PromoSheet = tmp9(tmp3[20]).PromoSheet;
              obj6 = { direction: "horizontal", justify: "center", align: "center", spacing: analyticsLocations(id1[7]).space.PX_10, children: items5 };
              Stack = tmp9(tmp3[23]).Stack;
              const obj7 = { game: stateFromStores, size: code(id1[24]).GameIconSizes.LARGE };
              const tmp2Result2 = analyticsLocations(id1[24]);
              items5 = [closure_10(tmp2Result2, obj7), , ];
              const obj8 = { style: tmp.linkDots, children: items6 };
              const obj9 = { style: tmp.linkDot };
              items6 = [closure_10(closure_5, obj9), , ];
              const obj10 = { style: tmp.linkDot };
              items6[1] = closure_10(closure_5, obj10);
              const obj11 = { style: tmp.linkDot };
              items6[2] = closure_10(closure_5, obj11);
              items5[1] = closure_11(closure_5, obj8);
              let avatarSource;
              const Avatar = tmp9(tmp3[25]).Avatar;
              tmp22 = closure_11;
              if (stateFromStores1 != null) {
                avatarSource = stateFromStores1.getAvatarSource(undefined);
              }
              if (avatarSource == null) {
                avatarSource = null;
              }
              const obj12 = { source: avatarSource, size: code(id1[25]).AvatarSizes.XXLARGE };
              items5[2] = closure_10(Avatar, obj12);
              intl = tmp9(tmp3[21]).intl;
              obj13 = { gameName: tmp4.application.name, displayNoun };
              intl2 = tmp9(tmp3[21]).intl;
              obj14 = { displayNoun };
              obj15 = { text: intl3.string(analyticsLocations(id1[22]).qD9GKX), icon: closure_10(ExperimentalGameControllerLinkIcon, obj16), iconPosition: "start", size: "lg", onPress: callback };
              Button = tmp9(tmp3[26]).Button;
              intl3 = tmp9(tmp3[21]).intl;
              obj16 = { size: "sm", color: analyticsLocations(id1[7]).colors.WHITE };
              ExperimentalGameControllerLinkIcon = tmp9(tmp3[27]).ExperimentalGameControllerLinkIcon;
              return closure_10(PromoSheet, obj5);
            }
          }
        }
        const obj17 = { header: closure_10(code(id1[19]).BottomSheetTitleHeader, { title: null }), title: intl4.string(code(id1[21]).t.R0RpRX), description: formatToPlainStringResult };
        const PromoSheet2 = tmp9(tmp3[20]).PromoSheet;
        intl4 = tmp9(tmp3[21]).intl;
        formatToPlainStringResult = undefined;
        const tmp26 = closure_10;
        if ("link_unavailable" === gameOrganizationAccountLinkStatus) {
          const intl5 = tmp9(tmp3[21]).intl;
          const obj18 = { gameName: tmp4.application.name };
          formatToPlainStringResult = intl5.formatToPlainString(tmp2(tmp3[22]).yoPvEj, obj18);
        }
        return tmp26(PromoSheet2, obj17);
      }
    }
    const obj19 = { startExpanded: true, header: closure_10(code(id1[19]).BottomSheetTitleHeader, { title: null }), children: closure_10(startAuthorization, obj20) };
    const BottomSheet = tmp9(tmp3[18]).BottomSheet;
    obj20 = { style: tmp.loading };
    return closure_10(BottomSheet, obj19);
  }
};
