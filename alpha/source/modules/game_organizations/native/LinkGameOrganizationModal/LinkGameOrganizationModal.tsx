// Module ID: 21133
// Function ID: 21134
// Name: LinkGameOrganizationModal
// Dependencies: [32, 19, 21131, 21134, 21, 7534, 7050, 21135, 12629, 21137, 21138, 21139, 21144, 21151, 12821, 21143, 1114, 2]
// Exports: default

// Module 21133 (LinkGameOrganizationModal)
import Fragment from "Fragment" /* 21 */;
import NavigatorHeader from "NavigatorHeader" /* 7050 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21131 */;
import NoLinkableGameOrganizationsScreenDefault from "NoLinkableGameOrganizationsScreen" /* 21135 */;
import getInitialChannelLinkChoicesDefault from "getInitialChannelLinkChoices" /* 21138 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 21134 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
function NoLinkableGameOrganizationsModal(game) {
  game = game.game;
  let obj = game(7534);
  const items = [game];
  const navigatorScreens = obj.useNavigatorScreens(() => {
    let obj3;
    const obj = {};
    const NO_ORGANIZATIONS = metroRequire.NO_ORGANIZATIONS;
    const obj2 = {
      headerLeft: obj3.getHeaderCloseButton(metroImportDefault),
      headerTitle() {
        return null;
      },
      render() {
        return jsx(NoLinkableGameOrganizationsScreenDefault, { game });
      }
    };
    obj[NO_ORGANIZATIONS] = obj2;
    obj3 = NavigatorHeader;
    return obj;
  }, items);
  return jsx(game(12629).Modal, { screens: navigatorScreens, initialRouteName: constants.NO_ORGANIZATIONS });
}
function LinkGameOrganizationStepModal(game) {
  let closure_3;
  let closure_5;
  let closure_7;
  let first;
  let first1;
  let intl;
  game = game.game;
  const guildId = game.guildId;
  const gameOrganizations = game.gameOrganizations;
  first = undefined;
  LinkGameOrganizationStep = undefined;
  first1 = undefined;
  closure_7 = undefined;
  let callback;
  let callback1;
  let tmp2 = gameOrganizations;
  const tmp = guildId;
  const tmp3 = guildId(gameOrganizations[9])(guildId);
  _slicedToArray = tmp3;
  let obj = first;
  [first, LinkGameOrganizationStep] = first.useState(null);
  [first1, closure_7] = first.useState({});
  let id;
  const useCallback = first.useCallback;
  if (first != null) {
    id = first.id;
  }
  const items = [id, tmp3];
  callback = useCallback((id) => {
    let id1;
    id = id.id;
    if (first != null) {
      id1 = first.id;
    }
    if (id !== id1) {
      closure_7(getInitialChannelLinkChoicesDefault(id.channels, closure_3));
    }
    closure_5(id);
  }, items);
  callback1 = obj.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    closure_7((arg0) => {
      const obj = {};
      const merged = Object.assign(arg0);
      obj[closure_0] = closure_1;
      return obj;
    });
  }, []);
  let obj2 = game(tmp2[5]);
  const items1 = [game, guildId, gameOrganizations, first, tmp3, first1, callback, callback1];
  const navigatorScreens = obj2.useNavigatorScreens(() => {
    let channelLinkChoices;
    let linkableChannels;
    let obj3;
    let obj5;
    let obj7;
    let onChannelLinkChoiceChange;
    let onSelectGameOrganization;
    let selectedGameOrganization;
    let obj = {};
    const SELECT_ORGANIZATION = LinkGameOrganizationStep.SELECT_ORGANIZATION;
    const obj2 = {
      headerLeft: obj3.getHeaderCloseButton(metroImportDefault),
      render() {
        const obj = { game, gameOrganizations, selectedGameOrganization, onSelectGameOrganization };
        return callback(game(gameOrganizations[11]).SelectOrganizationStep, obj);
      }
    };
    obj[SELECT_ORGANIZATION] = obj2;
    obj3 = NavigatorHeader;
    const SELECT_CHANNELS = LinkGameOrganizationStep.SELECT_CHANNELS;
    const obj4 = {
      headerLeft: obj5.getHeaderBackButton(),
      render() {
        let tmp2 = null;
        if (null != selectedGameOrganization) {
          const obj = { game, guildId, gameOrganization: tmp, linkableChannels, channelLinkChoices, onChannelLinkChoiceChange };
          tmp2 = callback(game(gameOrganizations[12]).SelectChannelsStep, obj);
        }
        return tmp2;
      }
    };
    obj[SELECT_CHANNELS] = obj4;
    obj5 = NavigatorHeader;
    const REVIEW = LinkGameOrganizationStep.REVIEW;
    const obj6 = {
      headerLeft: obj7.getHeaderBackButton(),
      render() {
        let tmp2 = null;
        if (null != selectedGameOrganization) {
          const obj = { game, guildId, gameOrganization: tmp, channelLinkChoices };
          tmp2 = callback(game(gameOrganizations[13]).ReviewStep, obj);
        }
        return tmp2;
      }
    };
    obj[REVIEW] = obj6;
    obj7 = NavigatorHeader;
    return obj;
  }, items1);
  let obj3 = { screens: navigatorScreens, initialRouteName: LinkGameOrganizationStep.SELECT_ORGANIZATION, steps: tmp(tmp2[15])(first), headerBackTitle: intl.string(game(tmp2[16]).t["13/7kX"]) };
  const StepModal = game(tmp2[14]).StepModal;
  intl = game(tmp2[16]).intl;
  return callback(StepModal, obj3);
}
let _slicedToArray = _slicedToArray_mod;
let LinkGameOrganizationStep = GameOrganizationsConstants.LinkGameOrganizationStep;
({ LinkGameOrganizationScenes: metroRequire, closeLinkGameOrganizationModal: metroImportDefault } = LinkGameOrganizationModalConstants);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx");

export default function LinkGameOrganizationModal(arg0) {
  let game;
  let gameOrganizations;
  let tmp4;
  ({ game, gameOrganizations } = arg0);
  if (0 === gameOrganizations.length) {
    tmp4 = <NoLinkableGameOrganizationsModal game={game} />;
  } else {
    tmp4 = <LinkGameOrganizationStepModal game={game} guildId={tmp} gameOrganizations={gameOrganizations} />;
  }
  return tmp4;
};
