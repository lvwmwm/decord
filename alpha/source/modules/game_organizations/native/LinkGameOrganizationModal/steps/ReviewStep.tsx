// Module ID: 21003
// Function ID: 21004
// Name: ReviewStep
// Dependencies: [5, 32, 19, 20986, 21, 1508, 12615, 7740, 21004, 6952, 15755, 21005, 21007, 8115, 8117, 5826, 575, 20988, 1114, 2708, 21010, 21011, 21012, 10876, 21013, 12623, 5841, 2]
// Exports: ReviewStep

// Module 21003 (ReviewStep)
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20986 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c4, c5, closure_2, navigation;

let metroImportAll;
let metroImportDefault;
let closure_6 = LinkGameOrganizationModalConstants.closeLinkGameOrganizationModal;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/steps/ReviewStep.tsx");

export function ReviewStep(game) {
  let Button;
  let channels;
  let first;
  let gameOrganization;
  let icon;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items1;
  let items2;
  let items3;
  let obj10;
  let obj12;
  let obj13;
  let obj17;
  let obj7;
  let obj9;
  let roles;
  let tmp4Result3;
  game = game.game;
  ({ guildId: importDefault, gameOrganization } = game);
  const channelLinkChoices = game.channelLinkChoices;
  let obj = function _handleConfirm() {
    let guildId;
    let id;
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_1;
      let obj7;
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
              error = tmp4;
              closure_2_8(true);
              c3 = 1;
              const obj4 = { guildId, gameOrganizationId: id.id, applicationId, channelLinkChoices };
              c4 = 2;
              c5 = 1;
              const obj5 = { value: obj7.linkGameOrganization(obj4), done: false };
              obj7 = error(closure_2[10]);
              return obj5;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              error = closure_2;
              closure_129_8(false);
              const obj6 = { error };
              tmp(closure_2[12])(obj6);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              applicationId();
              obj = { game: closure_129_0, guildId: closure_129_1, gameOrganizationName: closure_129_2.name, displayNoun: closure_129_5 };
              tmp(closure_2[11])(obj);
              c3 = 0;
            }
            c5 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp25) {
          closure_2 = tmp25;
          if (0 === c3) {
            c5 = 3;
            throw tmp25;
          } else {
            c4 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = game;
  obj = game(gameOrganization[5]);
  navigation = obj.useNavigation();
  const tmp4 = importDefault;
  const tmp5 = require("useGameOrganizationApplicationConfig");
  const displayNoun = tmp5(game.getOfficialApplicationId()).displayNoun;
  const applicationId = gameOrganization.applicationId;
  ({ roles, channels } = gameOrganization);
  let obj2 = game(gameOrganization[7]);
  const getOrFetchApplication = obj2.useGetOrFetchApplication(applicationId);
  const arr = require("useChannelLinkChoiceLinks")(channels, channelLinkChoices);
  const tmp7 = navigation(displayNoun.useState(false), 2);
  const disabled = tmp7[0];
  let closure_8 = tmp7[1];
  const items = [navigation, disabled];
  const layoutEffect = displayNoun.useLayoutEffect(() => {
    let closure_0;
    obj = game(gameOrganization[9]);
    const headerBackButton = obj.getHeaderBackButton(undefined, first);
    const obj2 = {
      headerLeft(arg0) {
        obj = { disabled };
        const merged = Object.assign(arg0);
        return closure_0(obj);
      },
      gestureEnabled: !first
    };
    navigation.setOptions(obj2);
  }, items);
  let tmp13Result = roles.length > 0;
  let tmp13Result2 = arr.length > 0;
  const ModalScreen = game(gameOrganization[13]).ModalScreen;
  const ModalContent = game(gameOrganization[14]).ModalContent;
  let obj3 = { spacing: require("native").space.PX_32, children: items1 };
  const Stack = game(gameOrganization[15]).Stack;
  let obj4 = { title: intl.string(require("module_2708")["5Y95WX"]) };
  const tmp14 = require("LinkGameOrganizationStepHeader");
  intl = game(gameOrganization[18]).intl;
  items1 = [disabled(tmp14, obj4), ];
  let obj5 = { spacing: require("native").space.PX_24, children: items2 };
  const Stack2 = game(gameOrganization[15]).Stack;
  let obj6 = { gameOrganization, application: getOrFetchApplication, game: obj7 };
  obj7 = { id: game.id, name: game.name, icon };
  const media = game.media;
  icon = undefined;
  const tmp15 = require("GameOrganizationCard");
  if (media != null) {
    icon = media.icon;
  }
  if (icon == null) {
    icon = null;
  }
  items2 = [tmp13(tmp15, obj6), , ];
  if (tmp13Result) {
    let obj8 = { title: intl2.string(tmp4(tmp2[19]).a5Zg5w), description: intl3.formatToPlainString(tmp4(tmp2[19]).rIarAg, obj9), children: tmp13(tmp4Result3, obj10) };
    const tmp4Result = tmp4(gameOrganization[21]);
    intl2 = tmp(tmp2[18]).intl;
    intl3 = tmp(tmp2[18]).intl;
    obj9 = { displayNoun, gameName: game.name };
    obj10 = {
      children: roles.map((name) => {
          const id = name.id;
          obj = { role: { id, name: name.name, colorString: null }, disableInteraction: true };
          return first(require("RolePill"), obj, id);
        })
    };
    tmp4Result3 = tmp4(gameOrganization[22]);
    tmp13Result = tmp13(tmp4Result, obj8);
  }
  items2[1] = tmp13Result;
  if (tmp13Result2) {
    const obj11 = { title: intl4.string(tmp4(gameOrganization[19]).DoLpwh), description: intl5.formatToPlainString(tmp4(gameOrganization[19])["0asS+9"], obj12), children: disabled(tmp4(gameOrganization[24]), obj13) };
    const tmp4Result4 = tmp4(gameOrganization[21]);
    intl4 = tmp(tmp2[18]).intl;
    intl5 = tmp(tmp2[18]).intl;
    obj12 = { displayNoun, gameName: game.name };
    obj13 = { links: arr };
    tmp13Result2 = tmp13(tmp4Result4, obj11);
  }
  const obj14 = { children: items3 };
  items2[2] = tmp13Result2;
  const obj15 = { children: closure_8(Stack, obj3) };
  items1[1] = closure_8(Stack2, obj5);
  items3 = [tmp13(ModalContent, obj15), ];
  const obj16 = { children: disabled(Button, obj17) };
  const ModalFooter = tmp(tmp2[25]).ModalFooter;
  obj17 = {
    text: intl6.formatToPlainString(tmp4(gameOrganization[19]).PzMRNg, { displayNoun }),
    size: "lg",
    loading: disabled,
    disabled,
    onPress: function handleConfirm() {
      return obj(...arguments);
    }
  };
  Button = tmp(tmp2[26]).Button;
  intl6 = tmp(tmp2[18]).intl;
  items3[1] = disabled(ModalFooter, obj16);
  return closure_8(ModalScreen, obj14);
}
