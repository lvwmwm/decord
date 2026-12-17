// Module ID: 20980
// Function ID: 20981
// Name: LinkGameOrganizationModal
// Dependencies: [32, 19, 20978, 20981, 21, 7454, 6970, 20982, 12305, 20984, 20985, 20986, 20991, 20998, 12536, 20990, 1114, 2]
// Exports: default

// Module 20980 (LinkGameOrganizationModal)
import Fragment from "Fragment" /* 21 */;
import NavigatorHeader from "NavigatorHeader" /* 6970 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20978 */;
import NoLinkableGameOrganizationsScreenDefault from "NoLinkableGameOrganizationsScreen" /* 20982 */;
import getInitialChannelLinkChoicesDefault from "getInitialChannelLinkChoices" /* 20985 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20981 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
function NoLinkableGameOrganizationsModal(game) {
  game = game.game;
  let obj = game(7454);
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
  return jsx(game(12305).Modal, { screens: navigatorScreens, initialRouteName: constants.NO_ORGANIZATIONS });
}
function LinkGameOrganizationStepModal(game) {
  let closure_4;
  let closure_8;
  game = game.game;
  const guildId = game.guildId;
  const gameOrganizations = game.gameOrganizations;
  const error = game.error;
  let callback;
  let callback1;
  let tmp2 = gameOrganizations;
  const tmp = guildId;
  const tmp3 = guildId(gameOrganizations[9])(guildId);
  react = tmp3;
  let obj = react;
  const tmp4 = error(react.useState(null), 2);
  const first = tmp4[0];
  let closure_6 = tmp4[1];
  const tmp6 = error(react.useState({}), 2);
  const first1 = tmp6[0];
  jsx = tmp6[1];
  let id;
  const useCallback = react.useCallback;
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
      closure_8(getInitialChannelLinkChoicesDefault(id.channels, closure_4));
    }
    closure_6(id);
  }, items);
  callback1 = obj.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    closure_8((arg0) => {
      const obj = {};
      const merged = Object.assign(arg0);
      obj[closure_0] = closure_1;
      return obj;
    });
  }, []);
  let obj2 = game(tmp2[5]);
  const items1 = [game, guildId, gameOrganizations, error, first, tmp3, first1, callback, callback1];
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
        const obj = { game, gameOrganizations, error, selectedGameOrganization, onSelectGameOrganization };
        return closure_8(game(gameOrganizations[11]).SelectOrganizationStep, obj);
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
          tmp2 = closure_8(game(gameOrganizations[12]).SelectChannelsStep, obj);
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
          tmp2 = closure_8(game(gameOrganizations[13]).ReviewStep, obj);
        }
        return tmp2;
      }
    };
    obj[REVIEW] = obj6;
    obj7 = NavigatorHeader;
    return obj;
  }, items1);
  const StepModal = game(tmp2[14]).StepModal;
  const intl = game(tmp2[16]).intl;
  return <StepModal screens={navigatorScreens} initialRouteName={first.SELECT_ORGANIZATION} steps={tmp(tmp2[15])(first)} headerBackTitle={intl.string(game(tmp2[16]).t["13/7kX"])} />;
}
let react = react_mod;
const LinkGameOrganizationStep = GameOrganizationsConstants.LinkGameOrganizationStep;
({ LinkGameOrganizationScenes: metroRequire, closeLinkGameOrganizationModal: metroImportDefault } = LinkGameOrganizationModalConstants);
let jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx");

export default function LinkGameOrganizationModal(guildId) {
  let error;
  let game;
  let gameOrganizations;
  ({ game, gameOrganizations, error } = guildId);
  guildId = guildId.guildId;
  if (null == error) {
    let tmp;
    if (0 === gameOrganizations.length) {
      tmp = <NoLinkableGameOrganizationsModal game={game} />;
    }
    return tmp;
  }
  tmp = <LinkGameOrganizationStepModal game={game} guildId={guildId} gameOrganizations={gameOrganizations} error={error} />;
};
