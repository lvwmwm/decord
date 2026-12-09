// Module ID: 12273
// Function ID: 12274
// Name: GameOrganizationJoinActionSheet
// Dependencies: [19, 17, 2170, 1389, 11488, 21, 5186, 575, 12235, 504, 12228, 7613, 12274, 5617, 12229, 12236, 1266, 7596, 7595, 10732, 1113, 2678, 5707, 7620, 1188, 5722, 9438, 2]
// Exports: default

// Module 12273 (GameOrganizationJoinActionSheet)
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal" /* 12229 */;
import prefetchGameOrganizationAccountLinkStateDefault from "prefetchGameOrganizationAccountLinkState" /* 12274 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
import UserStore from "UserStore" /* 1389 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11488 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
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
  let tmp19;
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp = closure_12();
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
              const obj5 = { header: closure_10(code(id[18]).BottomSheetTitleHeader, { title: null }), illustration: tmp19(Stack, obj6), title: intl.formatToPlainString(analyticsLocations(id[21]).a1DdcF, obj13), description: intl2.formatToPlainString(analyticsLocations(id[21])["xd+PSv"], obj14), actions: closure_10(Button, obj15) };
              const PromoSheet = tmp6(tmp3[19]).PromoSheet;
              obj6 = { direction: "horizontal", justify: "center", align: "center", spacing: analyticsLocations(id[7]).space.PX_10, children: items5 };
              Stack = tmp6(tmp3[22]).Stack;
              const obj7 = { game: stateFromStores, size: code(id[23]).GameIconSizes.LARGE };
              const tmp2Result2 = analyticsLocations(id[23]);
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
              const Avatar = tmp6(tmp3[24]).Avatar;
              tmp19 = closure_11;
              if (stateFromStores1 != null) {
                avatarSource = stateFromStores1.getAvatarSource(undefined);
              }
              if (avatarSource == null) {
                avatarSource = null;
              }
              const obj12 = { source: avatarSource, size: code(id[24]).AvatarSizes.XXLARGE };
              items5[2] = closure_10(Avatar, obj12);
              intl = tmp6(tmp3[20]).intl;
              obj13 = { gameName: tmp4.application.name, displayNoun: str3 };
              intl2 = tmp6(tmp3[20]).intl;
              obj14 = { displayNoun: str3 };
              obj15 = { text: intl3.string(analyticsLocations(id[21]).qD9GKX), icon: closure_10(ExperimentalGameControllerLinkIcon, obj16), iconPosition: "start", size: "lg", onPress: callback };
              Button = tmp6(tmp3[25]).Button;
              intl3 = tmp6(tmp3[20]).intl;
              obj16 = { size: "sm", color: analyticsLocations(id[7]).colors.WHITE };
              ExperimentalGameControllerLinkIcon = tmp6(tmp3[26]).ExperimentalGameControllerLinkIcon;
              return closure_10(PromoSheet, obj5);
            }
          }
        }
        const obj17 = { header: closure_10(code(id[18]).BottomSheetTitleHeader, { title: null }), title: intl4.string(code(id[20]).t.R0RpRX), description: formatToPlainStringResult };
        const PromoSheet2 = tmp6(tmp3[19]).PromoSheet;
        intl4 = tmp6(tmp3[20]).intl;
        formatToPlainStringResult = undefined;
        const tmp23 = closure_10;
        if ("link_unavailable" === gameOrganizationAccountLinkStatus) {
          const intl5 = tmp6(tmp3[20]).intl;
          const obj18 = { gameName: tmp4.application.name };
          formatToPlainStringResult = intl5.formatToPlainString(tmp2(tmp3[21]).yoPvEj, obj18);
        }
        return tmp23(PromoSheet2, obj17);
      }
    }
    const obj19 = { startExpanded: true, header: closure_10(code(id[18]).BottomSheetTitleHeader, { title: null }), children: closure_10(startAuthorization, obj20) };
    const BottomSheet = tmp6(tmp3[17]).BottomSheet;
    obj20 = { style: tmp.loading };
    return closure_10(BottomSheet, obj19);
  }
};
