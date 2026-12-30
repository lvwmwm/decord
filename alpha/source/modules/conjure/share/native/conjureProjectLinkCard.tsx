// Module ID: 12457
// Function ID: 12458
// Name: conjureProjectLinkCard
// Dependencies: [109, 5399, 2174, 5250, 1392, 5552, 12456, 5553, 12458, 12459, 9925, 8644, 8645, 8647, 2]
// Exports: conjureProjectLinkCardKey

// Module 12457 (conjureProjectLinkCard)
import ConjureProjectStore2 from "ConjureProjectStore" /* 5552 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 8644 */;
import enhanced_role_colors_EnhancedRoleColorUtils from "enhanced_role_colors/EnhancedRoleColorUtils" /* 8645 */;
import createDisplayNameStylesMobile from "createDisplayNameStylesMobile" /* 8647 */;
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9925 */;
import conjureShareApplicationDefault from "conjureShareApplication" /* 12458 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12459 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12456 */;
import size from "module_2" /* 2 */;

const ConjureProjectStore = ConjureProjectStore2;

function readConjureProjectLinkCard(applicationId, ticket, memo2) {
  let avatarURL;
  let avatarURL1;
  let channelId;
  let channelId2;
  let conjureSharedProjectPrimaryType;
  let guildId;
  let guildId2;
  let obj4;
  let obj6;
  let supported_surfaces;
  let ticketValid;
  let tmp10;
  let tmp11;
  let tmp15;
  let tmp16;
  let tmp25Result12;
  let tmp25Result9;
  let tmp5;
  let tmp9;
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
                const obj15 = ConjureProjectTypes;
                const conjureOriginalOwnerId = obj15.getConjureOriginalOwnerId(project);
                const user = UserStore.getUser(owner_user_id);
                let user1 = null;
                const obj16 = UserStore;
                if (null != conjureOriginalOwnerId) {
                  user1 = obj16.getUser(conjureOriginalOwnerId);
                }
                const obj = { type: "ready", application: conjureShareApplicationDefault(application, project), ownerId: owner_user_id, originalOwnerId: conjureOriginalOwnerId, creator: tmp5, originalCreator: tmp11, originalCreatorAvatarUrl: avatarURL, creatorAvatarUrl: avatarURL1, isPersonal: "user" === project.install_scope, primaryType: conjureSharedProjectPrimaryType(supported_surfaces), canRemix: ticketValid };
                tmp5 = null;
                if (null != user) {
                  ({ guildId, channelId } = memo2);
                  const roleStyle = AccessibilityStore.roleStyle;
                  const tmp25Result = useAuthorWithProcessedColor;
                  const userAuthorWithProcessedColor = tmp25Result.getUserAuthorWithProcessedColor(user, ChannelStore.getChannel(channelId));
                  const colorString = userAuthorWithProcessedColor.colorString;
                  const obj3 = { name: userAuthorWithProcessedColor.nick, onClick: obj4 };
                  obj4 = { action: "bindUserMenu", userId: user.id, linkColor: tmp9, roleColor: colorString, roleColors: tmp10, shouldShowRoleDot: "dot" === roleStyle && null != colorString, messageChannelId: channelId, fontId: tmp25Result9.getDisplayNameFontIdForMobileUser(user, guildId) };
                  tmp9 = null;
                  const colorStrings = userAuthorWithProcessedColor.colorStrings;
                  if ("username" === roleStyle) {
                    tmp9 = colorString;
                  }
                  tmp10 = null;
                  if ("hidden" !== roleStyle) {
                    tmp10 = null;
                    const tmp25Result8 = enhanced_role_colors_EnhancedRoleColorUtils;
                    if (tmp25Result8.isNativeMessageEligibleForEnhancedRoleColors(guildId, user.id)) {
                      tmp10 = colorStrings;
                    }
                  }
                  tmp5 = obj3;
                  tmp25Result9 = createDisplayNameStylesMobile;
                }
                tmp11 = null;
                if (null != user1) {
                  ({ guildId: guildId2, channelId: channelId2 } = memo2);
                  const roleStyle2 = AccessibilityStore.roleStyle;
                  const tmp25Result10 = useAuthorWithProcessedColor;
                  const userAuthorWithProcessedColor1 = tmp25Result10.getUserAuthorWithProcessedColor(user1, ChannelStore.getChannel(channelId2));
                  const colorString2 = userAuthorWithProcessedColor1.colorString;
                  const obj5 = { name: userAuthorWithProcessedColor1.nick, onClick: obj6 };
                  obj6 = { action: "bindUserMenu", userId: user1.id, linkColor: tmp15, roleColor: colorString2, roleColors: tmp16, shouldShowRoleDot: "dot" === roleStyle2 && null != colorString2, messageChannelId: channelId2, fontId: tmp25Result12.getDisplayNameFontIdForMobileUser(user1, guildId2) };
                  tmp15 = null;
                  const colorStrings2 = userAuthorWithProcessedColor1.colorStrings;
                  if ("username" === roleStyle2) {
                    tmp15 = colorString2;
                  }
                  tmp16 = null;
                  if ("hidden" !== roleStyle2) {
                    tmp16 = null;
                    const tmp25Result11 = enhanced_role_colors_EnhancedRoleColorUtils;
                    if (tmp25Result11.isNativeMessageEligibleForEnhancedRoleColors(guildId2, user1.id)) {
                      tmp16 = colorStrings2;
                    }
                  }
                  tmp11 = obj5;
                  tmp25Result12 = createDisplayNameStylesMobile;
                }
                avatarURL = undefined;
                if (user1 != null) {
                  avatarURL = user1.getAvatarURL(memo2.guildId, 48);
                }
                if (avatarURL == null) {
                  avatarURL = null;
                }
                avatarURL1 = undefined;
                if (user != null) {
                  avatarURL1 = user.getAvatarURL(memo2.guildId, 72);
                }
                if (avatarURL1 == null) {
                  avatarURL1 = null;
                }
                supported_surfaces = project.supported_surfaces;
                conjureSharedProjectPrimaryType = conjureSharedProjectSurfaces.conjureSharedProjectPrimaryType;
                conjureSharedProjectSurfaces;
                if (supported_surfaces == null) {
                  supported_surfaces = [];
                }
                ticketValid = status.ticketValid || canRemixProject(project);
                if (ticketValid) {
                  const tmp25Result14 = ConjureMobileExperiment;
                  ticketValid = tmp25Result14.isConjureMobileEnabled("ConjureProjectLinkCard");
                }
                return obj;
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
