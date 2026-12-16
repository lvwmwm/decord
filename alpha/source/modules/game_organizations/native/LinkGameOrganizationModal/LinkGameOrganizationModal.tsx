// Module ID: 20951
// Function ID: 20952
// Name: LinkGameOrganizationModal
// Dependencies: [19, 20952, 21, 7439, 6955, 20953, 12294, 20955, 20959, 20960, 12525, 1114, 2]
// Exports: default

// Module 20951 (LinkGameOrganizationModal)
import Fragment from "Fragment" /* 21 */;
import NavigatorHeader from "NavigatorHeader" /* 6955 */;
import NoLinkableGameOrganizationsScreenDefault from "NoLinkableGameOrganizationsScreen" /* 20953 */;
import react from "react" /* 19 */;
import LinkGameOrganizationModalConstants from "LinkGameOrganizationModalConstants" /* 20952 */;
import size from "module_2" /* 2 */;

function NoLinkableGameOrganizationsModal(game) {
  game = game.game;
  let obj = game(7439);
  items = [game];
  const navigatorScreens = obj.useNavigatorScreens(() => {
    let obj3;
    const obj = {};
    const NO_ORGANIZATIONS = LinkGameOrganizationScenes.NO_ORGANIZATIONS;
    const obj2 = {
      headerLeft: obj3.getHeaderCloseButton(closeLinkGameOrganizationModal),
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
  return jsx(game(12294).Modal, { screens: navigatorScreens, initialRouteName: LinkGameOrganizationScenes.NO_ORGANIZATIONS });
}
function LinkGameOrganizationStepModal(game) {
  game = game.game;
  const gameOrganizations = game.gameOrganizations;
  const error = game.error;
  let obj = game(error[3]);
  items = [game, gameOrganizations, error];
  const navigatorScreens = obj.useNavigatorScreens(() => {
    let obj3;
    let obj5;
    let obj7;
    const obj = {};
    const SELECT_ORGANIZATION = LinkGameOrganizationScenes.SELECT_ORGANIZATION;
    const obj2 = {
      headerLeft: obj3.getHeaderCloseButton(closeLinkGameOrganizationModal),
      render() {
        return jsx(game(error[7]).SelectOrganizationStep, { game, gameOrganizations, error });
      }
    };
    obj[SELECT_ORGANIZATION] = obj2;
    obj3 = NavigatorHeader;
    const SELECT_CHANNELS = LinkGameOrganizationScenes.SELECT_CHANNELS;
    const obj4 = {
      headerLeft: obj5.getHeaderBackButton(),
      render() {
        return jsx(game(error[8]).SelectChannelsStep, { game });
      }
    };
    obj[SELECT_CHANNELS] = obj4;
    obj5 = NavigatorHeader;
    const REVIEW = LinkGameOrganizationScenes.REVIEW;
    const obj6 = {
      headerLeft: obj7.getHeaderBackButton(),
      render() {
        return jsx(game(error[9]).ReviewStep, { game });
      }
    };
    obj[REVIEW] = obj6;
    obj7 = NavigatorHeader;
    return obj;
  }, items);
  const StepModal = game(error[10]).StepModal;
  const intl = game(error[11]).intl;
  return <StepModal screens={navigatorScreens} initialRouteName={LinkGameOrganizationScenes.SELECT_ORGANIZATION} steps={items} headerBackTitle={intl.string(game(error[11]).t["13/7kX"])} />;
}
const LinkGameOrganizationScenes = LinkGameOrganizationModalConstants.LinkGameOrganizationScenes;
const closeLinkGameOrganizationModal = LinkGameOrganizationModalConstants.closeLinkGameOrganizationModal;
const jsx = Fragment.jsx;
let items = [, , ];
({ SELECT_ORGANIZATION: arr[0], SELECT_CHANNELS: arr[1], REVIEW: arr[2] } = LinkGameOrganizationScenes);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModal.tsx");

export default function LinkGameOrganizationModal(arg0) {
  let error;
  let game;
  let gameOrganizations;
  ({ game, gameOrganizations, error } = arg0);
  if (null == error) {
    let tmp;
    if (0 === gameOrganizations.length) {
      tmp = <NoLinkableGameOrganizationsModal game={game} />;
    }
    return tmp;
  }
  tmp = <LinkGameOrganizationStepModal game={game} gameOrganizations={gameOrganizations} error={error} />;
};
