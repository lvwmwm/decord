// Module ID: 19236
// Function ID: 19237
// Name: useConjureDeepLinkAction
// Dependencies: [19, 5162, 5174, 5242, 5489, 7897, 1071, 10948, 504, 10910, 7922, 19237, 1114, 4451, 19238, 558, 2]
// Exports: default

// Module 19236 (useConjureDeepLinkAction)
import shallowEqualDefault from "shallowEqual" /* 558 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5489 */;
import conjureAppInServer from "conjureAppInServer" /* 7922 */;
import openConjureDestination from "openConjureDestination" /* 10910 */;
import useConjurePublishAction from "useConjurePublishAction" /* 10948 */;
import conjurePinnableProject from "conjurePinnableProject" /* 19237 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import GuildStore from "GuildStore" /* 5174 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const ConjureProjectStore = ConjureProjectStore2;
let _require;

function areResolvedDeepLinksEqual(kind, kind2) {
  if (kind.kind !== kind2.kind) {
    return false;
  } else {
    kind = kind.kind;
    if ("destination" === kind) {
      const tmp7 = "destination" === kind2.kind && shallowEqualDefault(kind.destination, kind2.destination);
      return tmp7;
    } else if ("patch_notes_offer" === kind) {
      const tmp4 = "patch_notes_offer" === kind2.kind && shallowEqualDefault(kind.editorProps, kind2.editorProps);
      return tmp4;
    } else if ("patch_notes_sent" === kind) {
      const tmp = "patch_notes_sent" === kind2.kind && shallowEqualDefault(kind.sent, kind2.sent);
      return tmp;
    } else {
      return true;
    }
  }
}
const canPublishProject = ConjureProjectStore2.canPublishProject;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/conjure/destinations/useConjureDeepLinkAction.tsx");

export default function useConjureDeepLinkAction(projectId, arg1) {
  let guildId;
  let stateFromStores;
  _require = projectId;
  let type = arg1;
  let obj = stateFromStores;
  const tmp = _require;
  const context = stateFromStores.useContext(require("useConjurePublishAction").ConjurePublishActionContext);
  const tmp2 = guildId;
  guildId = undefined;
  if (context != null) {
    guildId = context.guildId;
  }
  if (guildId == null) {
    guildId = null;
  }
  const items = [ConjureProjectStore, ConjurePublishStatusStore, ChannelStore, GuildStore, PermissionStore];
  const items1 = [projectId, arg1, guildId];
  const tmpResult = tmp(tmp2[8]);
  stateFromStores = tmpResult.useStateFromStores(items, () => {
    let obj11;
    let obj13;
    let obj15;
    let obj18;
    let obj19;
    let obj21;
    let obj26;
    let obj49;
    let obj8;
    if ("overlay" === type.type) {
      let obj4;
      const obj25 = openConjureDestination;
      if (obj25.canOpenConjureOverlay()) {
        obj4 = { kind: "destination", destination: { type: "overlay" } };
        const obj2 = { kind: "destination", destination: { type: "overlay" } };
      } else {
        obj4 = { kind: "unavailable" };
      }
      return obj4;
    } else if (null == projectId) {
      return "patch_notes" === type.type ? { kind: "hidden" } : { kind: "unavailable" };
    } else {
      const project = ConjureProjectStore.getProject(tmp34);
      type = tmp.type;
      if ("app_channel" !== type) {
        if ("voice_channel" !== type) {
          if ("profile_widget" === type) {
            let obj7;
            if (null == project) {
              obj7 = { kind: "unavailable" };
            } else {
              let tmp25;
              if ("guild" === project.install_scope) {
                const guild_id2 = project.guild_id;
                tmp25 = guild_id2;
              }
              obj7 = { kind: "destination", destination: obj8 };
              obj8 = { type: "profile_widget", guildId: tmp25, applicationId: project.application_id };
            }
            return obj7;
          } else if ("bot_dm" === type) {
            let obj10;
            if (null == project) {
              obj10 = { kind: "unavailable" };
            } else {
              obj10 = { kind: "destination", destination: obj11 };
              obj11 = { type: "bot_dm", botUserId: obj19.conjureProductionBotUserId(project) };
              obj19 = conjureAppInServer;
            }
            return obj10;
          } else if ("activity" === type) {
            let obj12;
            if (null == project) {
              obj12 = { kind: "unavailable" };
            } else {
              obj12 = { kind: "destination", destination: obj13 };
              obj13 = { type: "activity", applicationId: project.application_id };
            }
            return obj12;
          } else if ("automod" === type) {
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  const guild = GuildStore.getGuild(project.guild_id);
                  if (null != guild) {
                    let obj16;
                    if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
                      const obj14 = { kind: "destination", destination: obj15 };
                      obj16 = obj14;
                      obj15 = { type: "automod", guildId: project.guild_id };
                    }
                    return obj16;
                  }
                  obj16 = { kind: "unavailable" };
                }
              }
            }
            return { kind: "unavailable" };
          } else if ("server" === type) {
            if (null != project) {
              if ("guild" === project.install_scope) {
                if (null != project.guild_id) {
                  let obj17;
                  if (null != GuildStore.getGuild(project.guild_id)) {
                    obj17 = { kind: "destination", destination: obj18 };
                    obj18 = { type: "server", guildId: project.guild_id };
                  }
                  return obj17;
                }
              }
            }
            obj17 = { kind: "unavailable" };
          } else if ("rail_pin" === type) {
            const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp34);
            let views;
            if (publishStatus != null) {
              views = publishStatus.views;
            }
            const tmp13 = null != views && publishStatus.views.views.length > 0;
            const obj5 = openConjureDestination;
            if (obj5.canPinConjureAppToRail()) {
              let obj22;
              const obj6 = conjurePinnableProject;
              if (obj6.canPinConjureProjectToRail(project, tmp13)) {
                let obj20;
                if (null == project) {
                  obj20 = { kind: "unavailable" };
                } else {
                  obj20 = { kind: "destination", destination: obj21 };
                  obj21 = { type: "rail_pin", projectId: null, projectName: null };
                  ({ id: obj9.projectId, name: obj9.projectName } = project);
                }
                obj22 = obj20;
              }
              return obj22;
            }
            obj22 = { kind: "unavailable" };
          } else if ("patch_notes" === type) {
            const publishStatus1 = ConjurePublishStatusStore.getPublishStatus(tmp34);
            let found;
            if (publishStatus1 != null) {
              const patchNotesSent = publishStatus1.patchNotesSent;
              if (patchNotesSent != null) {
                found = patchNotesSent.find((publishedRevision) => publishedRevision.publishedRevision === revision.revision);
              }
            }
            if (found == null) {
              found = null;
            }
            if (null != found) {
              return { kind: "patch_notes_sent", sent: found };
            } else {
              if (null != project) {
                if ("guild" === project.install_scope) {
                  if (canPublishProject(project)) {
                    let publishedRevision;
                    const revision = tmp.revision;
                    if (publishStatus1 != null) {
                      publishedRevision = publishStatus1.publishedRevision;
                    }
                    if (revision === publishedRevision) {
                      let obj24;
                      let guild_id = project.guild_id;
                      if (guild_id == null) {
                        let publishGuildIdResult = null;
                        if (null != guildId) {
                          const obj = useConjurePublishAction;
                          publishGuildIdResult = obj.publishGuildId(project, tmp6);
                        }
                        guild_id = publishGuildIdResult;
                      }
                      if (null == guild_id) {
                        obj24 = { kind: "hidden" };
                      } else {
                        obj24 = { kind: "patch_notes_offer", editorProps: obj26 };
                        obj26 = { projectId, guildId: guild_id, applicationId: null, projectName: null, publishedRevision: type.revision };
                        ({ application_id: obj3.applicationId, name: obj3.projectName } = project);
                      }
                      return obj24;
                    }
                  }
                }
              }
              return { kind: "hidden" };
            }
          }
        }
      }
      const channel = ChannelStore.getChannel(tmp.channelId);
      let guild_id1;
      if (channel != null) {
        guild_id1 = channel.guild_id;
      }
      if (guild_id1 == null) {
        let guild_id3;
        if (project != null) {
          guild_id3 = project.guild_id;
        }
        guild_id1 = guild_id3;
      }
      if (guild_id1 == null) {
        guild_id1 = null;
      }
      if (null != channel) {
        if (null != guild_id1) {
          let obj50;
          if (PermissionStore.can(Permissions.VIEW_CHANNEL, channel)) {
            const obj27 = { kind: "destination", destination: obj49 };
            obj50 = obj27;
            obj49 = { type: type.type, guildId: guild_id1, channelId: type.channelId };
          }
          return obj50;
        }
      }
      obj50 = { kind: "unavailable" };
    }
  }, items1, areResolvedDeepLinksEqual);
  const items2 = [stateFromStores];
  return obj.useMemo(() => {
    let intl;
    const kind = stateFromStores.kind;
    if ("destination" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjureDestination(stateFromStores.destination);
          }
      };
    } else if ("patch_notes_offer" === kind) {
      return {
        status: "ready",
        onPress() {
            const obj = projectId(guildId[9]);
            return obj.openConjurePatchNotesEditor(stateFromStores.editorProps);
          }
      };
    } else if ("patch_notes_sent" === kind) {
      let obj = {
        status: "ready",
        muted: true,
        labelOverride: intl.formatToPlainString(_modDef4451["35VEu5"], obj4),
        onPress() {
            const obj = projectId(guildId[14]);
            return obj.openConjureSentPatchNotes(stateFromStores.sent);
          }
      };
      intl = intl2.intl;
      return obj;
    } else if ("unavailable" === kind) {
      return { status: "unavailable" };
    } else {
      return "hidden" === kind ? { status: "hidden" } : undefined;
    }
  }, items2);
};
