// Module ID: 20982
// Function ID: 20983
// Name: GuildSettingsLinkedGameOrganization
// Dependencies: [5, 32, 19, 17, 2148, 9329, 1391, 20983, 21, 5299, 575, 9456, 7740, 7737, 12607, 12615, 15755, 20984, 21007, 6926, 5826, 7744, 5827, 5841, 1114, 2708, 21014, 5736, 7761, 21015, 12636, 504, 15753, 6769, 21016, 2]
// Exports: default

// Module 20982 (GuildSettingsLinkedGameOrganization)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import _modDef2708 from "module_2708" /* 2708 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import Text_Text from "Text/Text" /* 5827 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12615 */;
import GameOrganizationBenefitsCarouselDefault from "GameOrganizationBenefitsCarousel" /* 12636 */;
import openGameOrganizationLinkAccountActionSheetDefault from "openGameOrganizationLinkAccountActionSheet" /* 21014 */;
import openGameOrganizationLinkUnavailableActionSheetDefault from "openGameOrganizationLinkUnavailableActionSheet" /* 21015 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameStore from "GameStore" /* 2148 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9329 */;
import UserStore from "UserStore" /* 1391 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20983 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5, closure_2, currentUser;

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
const LinkedGameOrganizationManagementDefault = tmp19(21016);
function LinkableGameCard(guildId) {
  let _undefined;
  let c6;
  let intl;
  let intl2;
  let items;
  let obj6;
  let obj7;
  let tmp9;
  guildId = guildId.guildId;
  let officialApplicationId;
  let getOrFetchApplication;
  let startAuthorization;
  let displayNoun;
  c6 = undefined;
  let str;
  function fetchAndOpenLinkModal() {
    return obj(...arguments);
  }
  let obj = function _fetchAndOpenLinkModal() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let obj4;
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
          return { value: "JSON", done: "+95" };
        }
      } else {
        let c3;
        try {
          let error;
          let gameOrganizations;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              error = tmp;
              gameOrganizations = undefined;
              if (null != data) {
                if (null != officialApplicationId) {
                  _undefined(true);
                  c3 = 2;
                  c4 = 3;
                  c5 = 1;
                  const obj5 = { value: obj4.fetchLinkableGameOrganizations(tmp32), done: false };
                  obj4 = gameOrganizations(closure_2[16]);
                  return obj5;
                }
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            closure_129_6(false);
            throw closure_2;
          } else {
            if (2 === c4) {
              c3 = 1;
              error = closure_2;
              const obj6 = { error };
              error(closure_2[18])(obj6);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_6(false);
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              gameOrganizations = value;
              obj = { game: closure_129_1, guildId: closure_129_0, gameOrganizations };
              error(closure_2[17])(obj);
              c3 = 1;
            }
            c3 = 0;
            closure_129_6(false);
          }
          c5 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp37) {
          closure_2 = tmp37;
          if (0 === c3) {
            c5 = 3;
            throw tmp37;
          } else if (1 === tmp39) {
            c4 = 1;
          } else {
            c4 = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const gameId = guildId.gameId;
  const tmp2 = guildId;
  const tmp3 = officialApplicationId;
  const tmp = closure_17();
  obj = guildId(officialApplicationId[11]);
  const data = obj.useGame(gameId).data;
  officialApplicationId = undefined;
  if (data != null) {
    officialApplicationId = data.getOfficialApplicationId();
  }
  const tmp2Result = tmp2(tmp3[12]);
  getOrFetchApplication = tmp2Result.useGetOrFetchApplication(officialApplicationId);
  startAuthorization = data(tmp3[13])(getOrFetchApplication).startAuthorization;
  const tmp2Result2 = tmp2(tmp3[14]);
  const gameOrganizationAccountLinkStatus = tmp2Result2.useGameOrganizationAccountLinkStatus(officialApplicationId);
  displayNoun = data(tmp3[15])(officialApplicationId).displayNoun;
  [tmp9, c6] = startAuthorization(displayNoun.useState(false), 2);
  const tmp8 = startAuthorization(displayNoun.useState(false), 2);
  if (null == data) {
    return null;
  } else {
    str = "link_unavailable";
    if (null != officialApplicationId) {
      str = gameOrganizationAccountLinkStatus;
    }
    const Card = tmp2(tmp3[19]).Card;
    let obj2 = { direction: "horizontal", align: "center", spacing: tmp6(tmp3[10]).space.PX_16, children: items };
    const Stack = tmp2(tmp3[20]).Stack;
    let obj3 = { game: data, size: tmp2(tmp3[21]).GameIconSizes.NORMAL };
    const tmp6Result = data(tmp3[21]);
    items = [closure_14(tmp6Result, obj3), , ];
    let obj4 = { variant: "body-md/semibold", color: "text-strong", style: tmp.gameName, children: data.name };
    items[1] = closure_14(tmp2(tmp3[22]).Text, obj4);
    let obj5 = {
      size: "sm",
      text: intl.formatToPlainString(tmp6(tmp3[25]).PzMRNg, obj6),
      accessibilityLabel: intl2.formatToPlainString(tmp6(tmp3[25])["75QWkQ"], obj7),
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
                      obj = data(officialApplicationId[27]);
                      obj.hideActionSheet(closure_2_12);
                      const obj2 = { analyticsLocations: items, onSuccess };
                      items = [data(officialApplicationId[28]).GUILD_SETTINGS];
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
    const Button = tmp2(tmp3[23]).Button;
    intl = tmp2(tmp3[24]).intl;
    obj6 = { displayNoun };
    intl2 = tmp2(tmp3[24]).intl;
    obj7 = { displayNoun, gameName: data.name };
    const obj8 = { children: closure_15(Stack, obj2) };
    items[2] = closure_14(Button, obj5);
    return closure_14(Card, obj8);
  }
}
function LinkGameOrganizationOptions(displayNoun) {
  let gameIdsToSelect;
  let guildId;
  let intl;
  let intl2;
  let intl3;
  let items;
  let items1;
  let items2;
  let items3;
  let require;
  ({ guildId: require, gameIdsToSelect } = displayNoun);
  displayNoun = displayNoun.displayNoun;
  let obj = { children: items1 };
  const obj2 = { spacing: nativeDefault.space.PX_12, children: items };
  const tmp = closure_17();
  const Stack = Stack_Stack.Stack;
  const obj3 = { variant: "heading-md/semibold", color: "text-strong", children: intl.string(_modDef2708.FzPkj2) };
  const Heading = Text_Text.Heading;
  intl = intl4.intl;
  items = [
    closure_14(Heading, obj3),
    gameIdsToSelect.map((gameId) => {
      const obj = { gameId, guildId: require };
      return gesture(LinkableGameCard, obj, gameId);
    })
  ];
  items1 = [closure_15(Stack, obj2), , ];
  const obj4 = { style: tmp.divider };
  items1[1] = closure_14(closure_7, obj4);
  const obj5 = { children: items3 };
  const obj6 = { spacing: nativeDefault.space.PX_24, children: items2 };
  const Stack2 = Stack_Stack.Stack;
  const obj7 = { variant: "heading-md/semibold", color: "text-strong", children: intl2.string(_modDef2708.Tt5YbA) };
  const Heading2 = Text_Text.Heading;
  intl2 = intl4.intl;
  items2 = [closure_14(Heading2, obj7), ];
  const obj8 = { displayNoun, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  const tmp2 = GameOrganizationBenefitsCarouselDefault;
  items2[1] = closure_14(tmp2, obj8);
  items3 = [closure_15(Stack2, obj6), ];
  const obj9 = { variant: "body-sm/normal", color: "text-muted", children: intl3.string(_modDef2708["xUI+dP"]) };
  const Text = Text_Text.Text;
  intl3 = intl4.intl;
  items3[1] = closure_14(Text, obj9);
  items1[2] = closure_15(closure_7, obj5);
  return closure_15(closure_16, obj);
}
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
  const Stack = tmp3(5826).Stack;
  const obj5 = { variant: "body-md/normal", color: "text-subtle", children: intl.formatToPlainString(_modDef2708.gR14cL, { displayNoun }) };
  const Text = tmp3(5827).Text;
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
      tmp20Result = null;
      if (null != stateFromStores) {
        const obj7 = { guildId: stateFromStores.id, gameIdsToSelect: tmp7, displayNoun };
        tmp20Result = tmp20(LinkGameOrganizationOptions, obj7);
      }
    }
    items5[1] = tmp20Result;
    obj4.children = items5;
    obj3.children = tmp22(Stack, obj4);
    return closure_14(tmp21, obj3);
  }
  const obj8 = { accessibilityLabel: intl2.string(require("intl").t.ZTNur7) };
  const ActivityIndicator = tmp3(6769).ActivityIndicator;
  intl2 = tmp3(1114).intl;
  tmp20Result = tmp20(ActivityIndicator, obj8);
};
