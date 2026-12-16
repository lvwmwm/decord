// Module ID: 11812
// Function ID: 11813
// Name: conjureProjectLinkCard
// Dependencies: [109, 2170, 5037, 1389, 5372, 11811, 9656, 6494, 11813, 2]
// Exports: conjureProjectLinkCardKey

// Module 11812 (conjureProjectLinkCard)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5372 */;
import useMessageAuthor from "useMessageAuthor" /* 6494 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9656 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11813 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 11811 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;

function readConjureProjectLinkCard(applicationId, ticket, memo2) {
  let avatarURL;
  let conjureSharedProjectTypes;
  let nick;
  let supported_surfaces;
  let ticketValid;
  const status = ConjureSharedProjectStore.getStatus(applicationId, ticket);
  if (null != status) {
    if ("loading" !== status.type) {
      if ("unavailable" !== status.type) {
        if ("no_access" !== status.type) {
          if ("expired" !== status.type) {
            const application = ApplicationStore.getApplication(applicationId);
            if (null == application) {
              return null;
            } else if ("info_only" === status.type) {
              return { type: "info_only", application };
            } else {
              const project = ConjureProjectStore.getProject(status.projectId);
              if (null == project) {
                return null;
              } else {
                const owner_user_id = project.owner_user_id;
                const user = UserStore.getUser(owner_user_id);
                const obj5 = ConjureMobileExperiment;
                const result = obj5.isConjureMobileEnabled("ConjureProjectLinkCard");
                const obj2 = { type: "ready", application, ownerId: owner_user_id, creatorName: nick, creatorAvatarUrl: avatarURL, projectTypes: conjureSharedProjectTypes(supported_surfaces), canRemix: ticketValid, canMakeYourOwn: result };
                nick = null;
                if (null != user) {
                  const tmp13Result = useMessageAuthor;
                  nick = tmp13Result.getUserAuthor(user, ChannelStore.getChannel(memo2.channelId)).nick;
                }
                avatarURL = undefined;
                if (user != null) {
                  avatarURL = user.getAvatarURL(memo2.guildId, 72);
                }
                if (avatarURL == null) {
                  avatarURL = null;
                }
                supported_surfaces = project.supported_surfaces;
                conjureSharedProjectTypes = conjureSharedProjectSurfaces.conjureSharedProjectTypes;
                conjureSharedProjectSurfaces;
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                ticketValid = (status.ticketValid || canRemixProject(project)) && result;
                return obj2;
              }
            }
          }
        }
        return { type: status.type };
      }
    }
  }
  return null;
}
let closure_2 = ["application"];
const canRemixProject = ConjureProjectStore2.canRemixProject;
let result = size.fileFinishedImporting("modules/conjure/share/native/conjureProjectLinkCard.tsx");

export { readConjureProjectLinkCard };
export function conjureProjectLinkCardKey(applicationId, ticket, memo2) {
  let coverImage;
  let description;
  let icon;
  let items;
  let name;
  const tmp = readConjureProjectLinkCard(applicationId, ticket, memo2);
  if (null == tmp) {
    return "";
  } else {
    if ("no_access" !== tmp.type) {
      if ("expired" !== tmp.type) {
        const _JSON = JSON;
        const obj = { application: items };
        ({ name, description, icon, coverImage } = tmp.application);
        const merged = Object.assign(_objectWithoutProperties(tmp, closure_2));
        items = [name, description, icon, coverImage];
        return stringify(obj);
      }
    }
    return tmp.type;
  }
}
