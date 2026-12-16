// Module ID: 20948
// Function ID: 20949
// Name: GuildSettingsLinkedGameOrganization
// Dependencies: [5, 32, 19, 17, 2147, 9331, 1390, 20949, 21, 5310, 575, 9458, 7743, 7740, 12481, 12489, 15537, 20950, 6929, 5830, 7747, 5831, 5845, 1114, 2695, 20961, 5740, 7764, 20962, 12510, 504, 15535, 6772, 20963, 2]
// Exports: default

// Module 20948 (GuildSettingsLinkedGameOrganization)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef2695 from "module_2695" /* 2695 */;
import Stack_Stack from "Stack/Stack" /* 5830 */;
import Text_Text from "Text/Text" /* 5831 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12489 */;
import GameOrganizationBenefitsCarouselDefault from "GameOrganizationBenefitsCarousel" /* 12510 */;
import openGameOrganizationLinkAccountActionSheetDefault from "openGameOrganizationLinkAccountActionSheet" /* 20961 */;
import openGameOrganizationLinkUnavailableActionSheetDefault from "openGameOrganizationLinkUnavailableActionSheet" /* 20962 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameStore from "GameStore" /* 2147 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9331 */;
import UserStore from "UserStore" /* 1390 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20949 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, closure_2, currentUser;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let tmp19;
let unpackModuleId;
const LinkedGameOrganizationManagementDefault = tmp19(20963);
function LinkableGameCard(gameId) {
  let _undefined;
  let c5;
  let intl;
  let intl2;
  let items;
  let obj6;
  let obj7;
  let tmp9;
  let data;
  let getOrFetchApplication;
  let startAuthorization;
  let displayNoun;
  react = undefined;
  let str;
  function fetchAndOpenLinkModal() {
    return obj(...arguments);
  }
  let obj = function _fetchAndOpenLinkModal() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let obj3;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          let gameOrganizations;
          let error;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              gameOrganizations = undefined;
              error = undefined;
              if (null != data) {
                if (null != officialApplicationId) {
                  _undefined(true);
                  gameOrganizations = [];
                  error = null;
                  c3 = 2;
                  c4 = 3;
                  c5 = 1;
                  const obj5 = { value: obj3.fetchLinkableGameOrganizations(tmp28), done: false };
                  obj3 = gameOrganizations(closure_2[16]);
                  return obj5;
                }
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            closure_129_5(false);
            throw closure_2;
          } else {
            if (2 === c4) {
              c3 = 1;
              error = closure_2;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_5(false);
              c5 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              gameOrganizations = value;
              c3 = 1;
            }
            c3 = 0;
            closure_129_5(false);
            const obj6 = { game: closure_129_0, gameOrganizations, error };
            error(closure_2[17])(obj6);
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp33) {
          closure_2 = tmp33;
          if (0 === c3) {
            c5 = 3;
            throw tmp33;
          } else if (1 === tmp35) {
            c4 = 1;
          } else {
            c4 = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  gameId = gameId.gameId;
  const tmp2 = data;
  const tmp3 = getOrFetchApplication;
  const tmp = closure_17();
  obj = data(getOrFetchApplication[11]);
  data = obj.useGame(gameId).data;
  let officialApplicationId;
  if (data != null) {
    officialApplicationId = data.getOfficialApplicationId();
  }
  const tmp2Result = tmp2(tmp3[12]);
  getOrFetchApplication = tmp2Result.useGetOrFetchApplication(officialApplicationId);
  startAuthorization = officialApplicationId(tmp3[13])(getOrFetchApplication).startAuthorization;
  const tmp2Result2 = tmp2(tmp3[14]);
  const gameOrganizationAccountLinkStatus = tmp2Result2.useGameOrganizationAccountLinkStatus(officialApplicationId);
  displayNoun = officialApplicationId(tmp3[15])(officialApplicationId).displayNoun;
  [tmp9, c5] = displayNoun(react.useState(false), 2);
  const tmp8 = displayNoun(react.useState(false), 2);
  if (null == data) {
    return null;
  } else {
    str = "link_unavailable";
    if (null != officialApplicationId) {
      str = gameOrganizationAccountLinkStatus;
    }
    const Card = tmp2(tmp3[18]).Card;
    let obj2 = { direction: "horizontal", align: "center", spacing: tmp6(tmp3[10]).space.PX_16, children: items };
    const Stack = tmp2(tmp3[19]).Stack;
    let obj3 = { game: data, size: tmp2(tmp3[20]).GameIconSizes.NORMAL };
    const tmp6Result = officialApplicationId(tmp3[20]);
    items = [closure_14(tmp6Result, obj3), , ];
    let obj4 = { variant: "body-md/semibold", color: "text-strong", style: tmp.gameName, children: data.name };
    items[1] = closure_14(tmp2(tmp3[21]).Text, obj4);
    let obj5 = {
      size: "sm",
      text: intl.formatToPlainString(tmp6(tmp3[24]).PzMRNg, obj6),
      accessibilityLabel: intl2.formatToPlainString(tmp6(tmp3[24])["75QWkQ"], obj7),
      loading: tmp13 || tmp9,
      disabled: tmp13,
      onPress: function handleLinkPress() {
          let icon;
          let media;
          let obj3;
          let onSuccess;
          if (null != data) {
            if ("linked" === str) {
              fetchAndOpenLinkModal();
            } else if ("needs_link" === str) {
              obj = {
                application: getOrFetchApplication,
                game: obj3,
                gameName: data.name,
                displayNoun,
                onLinkAccount() {
                      let items;
                      obj = officialApplicationId(getOrFetchApplication[26]);
                      obj.hideActionSheet(closure_2_12);
                      const obj2 = { analyticsLocations: items, onSuccess };
                      items = [officialApplicationId(getOrFetchApplication[27]).GUILD_SETTINGS];
                      startAuthorization(obj2);
                    }
              };
              obj3 = { id: null, name: null, icon };
              ({ id: obj2.id, name: obj2.name, media } = data);
              icon = undefined;
              const tmp7 = openGameOrganizationLinkAccountActionSheetDefault;
              if (media != null) {
                icon = media.icon;
              }
              if (icon == null) {
                icon = null;
              }
              tmp7(obj);
            } else if ("error" === str) {
              openGameOrganizationLinkUnavailableActionSheetDefault(data.name, str);
            }
          }
        }
    };
    const Button = tmp2(tmp3[22]).Button;
    intl = tmp2(tmp3[23]).intl;
    obj6 = { displayNoun };
    intl2 = tmp2(tmp3[23]).intl;
    obj7 = { displayNoun, gameName: data.name };
    const obj8 = { children: closure_15(Stack, obj2) };
    items[2] = closure_14(Button, obj5);
    return closure_14(Card, obj8);
  }
}
function LinkGameOrganizationOptions(gameIdsToSelect) {
  let intl;
  let intl2;
  let intl3;
  let items;
  let items1;
  let items2;
  let items3;
  gameIdsToSelect = gameIdsToSelect.gameIdsToSelect;
  const displayNoun = gameIdsToSelect.displayNoun;
  let obj = { children: items1 };
  const obj2 = { spacing: nativeDefault.space.PX_12, children: items };
  const tmp = closure_17();
  const Stack = Stack_Stack.Stack;
  const obj3 = { variant: "heading-md/semibold", color: "text-strong", children: intl.string(_modDef2695.FzPkj2) };
  const Heading = Text_Text.Heading;
  intl = intl4.intl;
  items = [
    gesture(Heading, obj3),
    gameIdsToSelect.map((gameId) => {
      const obj = { gameId };
      return closure_1_14(LinkableGameCard, obj, gameId);
    })
  ];
  items1 = [closure_15(Stack, obj2), , ];
  const obj4 = { style: tmp.divider };
  items1[1] = gesture(metroImportDefault, obj4);
  const obj5 = { children: items3 };
  const obj6 = { spacing: nativeDefault.space.PX_24, children: items2 };
  const Stack2 = Stack_Stack.Stack;
  const obj7 = { variant: "heading-md/semibold", color: "text-strong", children: intl2.string(_modDef2695.Tt5YbA) };
  const Heading2 = Text_Text.Heading;
  intl2 = intl4.intl;
  items2 = [gesture(Heading2, obj7), ];
  const obj8 = { displayNoun, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  const tmp2 = GameOrganizationBenefitsCarouselDefault;
  items2[1] = gesture(tmp2, obj8);
  items3 = [closure_15(Stack2, obj6), ];
  const obj9 = { variant: "body-sm/normal", color: "text-muted", children: intl3.string(_modDef2695["xUI+dP"]) };
  const Text = Text_Text.Text;
  intl3 = intl4.intl;
  items3[1] = gesture(Text, obj9);
  items1[2] = closure_15(metroImportDefault, obj5);
  return closure_15(authStore3, obj);
}
let react = react_mod;
({ ScrollView: metroRequire, View: metroImportDefault } = react_native);
({ GAME_IDS_FOR_SETTINGS_PAGE: unpackModuleId, GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY: closure_12, STAFF_GAME_IDS_FOR_SETTINGS_PAGE: map1 } = GameOrganizationsConstants);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = Fragment);
let createStyles = createStyles_mod;
let obj = { content: obj2, gameName: { flex: 1 }, divider: obj3 };
obj2 = { padding: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_17 = createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organizations/native/GuildSettingsLinkedGameOrganization.tsx");

export default function GuildSettingsLinkedGameOrganization(contentContainerStyle) {
  let closure_0;
  let guild;
  let intl;
  let intl2;
  let items4;
  let tmp7;
  _require = undefined;
  contentContainerStyle = contentContainerStyle.contentContainerStyle;
  const items = [GuildSettingsStore];
  const tmp2 = closure_17();
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => guild.getGuild());
  const items1 = [UserStore];
  const obj2 = require("get initialized");
  if (obj2.useStateFromStores(items1, () => {
    currentUser = currentUser.getCurrentUser();
    let flag;
    if (currentUser != null) {
      flag = currentUser.isStaff();
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  })) {
    const items2 = [];
    HermesBuiltin.arraySpread(items2, closure_13, HermesBuiltin.arraySpread(items2, closure_11, 0));
    tmp7 = items2;
  } else {
    tmp7 = tmp6;
  }
  _require = tmp7;
  const items3 = [GameStore];
  const tmp3Result = require("get initialized");
  const stateFromStores1 = tmp3Result.useStateFromStores(items3, () => {
    let fetching;
    return closure_0.some((item) => fetching.isFetching(item));
  });
  let id;
  const useLinkedGameOrganization = require("useLinkedGameOrganization").useLinkedGameOrganization;
  require("useLinkedGameOrganization");
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const linkedGameOrganization1 = useLinkedGameOrganization(id);
  const data = linkedGameOrganization1.data;
  let applicationId;
  const isLoading = linkedGameOrganization1.isLoading;
  if (data != null) {
    applicationId = data.applicationId;
  }
  if (applicationId == null) {
    let applicationId1;
    if (stateFromStores != null) {
      const linkedGameOrganization = stateFromStores.linkedGameOrganization;
      if (linkedGameOrganization != null) {
        applicationId1 = linkedGameOrganization.applicationId;
      }
    }
    applicationId = applicationId1;
  }
  const displayNoun = useGameOrganizationApplicationConfigDefault(applicationId).displayNoun;
  const obj3 = { contentContainerStyle: items4, children: null };
  items4 = [tmp2.content, contentContainerStyle];
  const obj4 = { spacing: nativeDefault.space.PX_24, children: null };
  const Stack = tmp3(5830).Stack;
  const obj5 = { variant: "body-md/normal", color: "text-subtle", children: intl.formatToPlainString(_modDef2695.gR14cL, { displayNoun }) };
  const Text = tmp3(5831).Text;
  intl = tmp3(1114).intl;
  const items5 = [closure_14(Text, obj5), ];
  const tmp21 = closure_6;
  const tmp22 = closure_15;
  if (!stateFromStores1) {
    let tmp20Result;
    if (!isLoading) {
      if (null != data) {
        if (null != stateFromStores) {
          const obj6 = { guild: stateFromStores, gameOrganization: data };
          tmp20Result = tmp20(LinkedGameOrganizationManagementDefault, obj6);
        }
      }
      const obj7 = { gameIdsToSelect: tmp7, displayNoun };
      tmp20Result = tmp20(LinkGameOrganizationOptions, obj7);
    }
    items5[1] = tmp20Result;
    obj4.children = items5;
    obj3.children = tmp22(Stack, obj4);
    return closure_14(tmp21, obj3);
  }
  const obj8 = { accessibilityLabel: intl2.string(require("intl").t.ZTNur7) };
  const ActivityIndicator = tmp3(6772).ActivityIndicator;
  intl2 = tmp3(1114).intl;
  tmp20Result = tmp20(ActivityIndicator, obj8);
};
