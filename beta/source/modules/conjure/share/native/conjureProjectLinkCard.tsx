// Module ID: 12353
// Function ID: 12354
// Name: conjureProjectLinkCard
// Dependencies: [109, 5397, 2174, 5248, 1392, 5550, 12352, 12354, 12355, 9921, 8642, 8643, 8645, 2]
// Exports: conjureProjectLinkCardKey

// Module 12353 (conjureProjectLinkCard)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5550 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 8642 */;
import enhanced_role_colors_EnhancedRoleColorUtils from "enhanced_role_colors/EnhancedRoleColorUtils" /* 8643 */;
import createDisplayNameStylesMobile from "createDisplayNameStylesMobile" /* 8645 */;
import conjureShareApplicationDefault from "conjureShareApplication" /* 12354 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12355 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12352 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;

function readConjureProjectLinkCard(applicationId, ticket, memo2) {
  let avatarURL;
  let channelId;
  let conjureSharedProjectPrimaryType;
  let guildId;
  let obj5;
  let supported_surfaces;
  let ticketValid;
  let tmp3Result2;
  let tmp6;
  let tmp7;
  let tmp8;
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
                const obj3 = { type: "ready", application: conjureShareApplicationDefault(application, project), ownerId: owner_user_id, creator: tmp8, creatorAvatarUrl: avatarURL, isPersonal: "user" === project.install_scope, primaryType: conjureSharedProjectPrimaryType(supported_surfaces), canRemix: ticketValid };
                tmp8 = null;
                if (null != user) {
                  ({ guildId, channelId } = memo2);
                  const roleStyle = AccessibilityStore.roleStyle;
                  const obj = useAuthorWithProcessedColor;
                  const userAuthorWithProcessedColor = obj.getUserAuthorWithProcessedColor(user, ChannelStore.getChannel(channelId));
                  const colorString = userAuthorWithProcessedColor.colorString;
                  const obj4 = { name: userAuthorWithProcessedColor.nick, onClick: obj5 };
                  obj5 = { action: "bindUserMenu", userId: user.id, linkColor: tmp6, roleColor: colorString, roleColors: tmp7, shouldShowRoleDot: "dot" === roleStyle && null != colorString, messageChannelId: channelId, fontId: tmp3Result2.getDisplayNameFontIdForMobileUser(user, guildId) };
                  tmp6 = null;
                  const colorStrings = userAuthorWithProcessedColor.colorStrings;
                  if ("username" === roleStyle) {
                    tmp6 = colorString;
                  }
                  tmp7 = null;
                  if ("hidden" !== roleStyle) {
                    tmp7 = null;
                    const tmp3Result = enhanced_role_colors_EnhancedRoleColorUtils;
                    if (tmp3Result.isNativeMessageEligibleForEnhancedRoleColors(guildId, user.id)) {
                      tmp7 = colorStrings;
                    }
                  }
                  tmp8 = obj4;
                  tmp3Result2 = createDisplayNameStylesMobile;
                }
                avatarURL = undefined;
                if (user != null) {
                  avatarURL = user.getAvatarURL(memo2.guildId, 72);
                }
                if (avatarURL == null) {
                  avatarURL = null;
                }
                supported_surfaces = project.supported_surfaces;
                conjureSharedProjectPrimaryType = conjureSharedProjectSurfaces.conjureSharedProjectPrimaryType;
                conjureSharedProjectSurfaces;
                const tmp10 = require;
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                ticketValid = status.ticketValid || canRemixProject(project);
                if (ticketValid) {
                  const tmp10Result = tmp10(9921);
                  ticketValid = tmp10Result.isConjureMobileEnabled("ConjureProjectLinkCard");
                }
                return obj3;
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
let closure_3 = ["application"];
const canRemixProject = ConjureProjectStore2.canRemixProject;
const result = size.fileFinishedImporting("modules/conjure/share/native/conjureProjectLinkCard.tsx");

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
        const merged = Object.assign(_objectWithoutProperties(tmp, closure_3));
        items = [name, description, icon, coverImage];
        return stringify(obj);
      }
    }
    return tmp.type;
  }
}
