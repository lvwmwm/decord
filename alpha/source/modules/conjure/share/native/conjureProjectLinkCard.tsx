// Module ID: 11909
// Function ID: 11910
// Name: conjureProjectLinkCard
// Dependencies: [109, 2171, 5091, 1389, 5425, 11908, 9724, 6546, 11910, 2]
// Exports: conjureProjectLinkCardKey

// Module 11909 (conjureProjectLinkCard)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5425 */;
import useMessageAuthor from "useMessageAuthor" /* 6546 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9724 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11910 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 11908 */;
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
