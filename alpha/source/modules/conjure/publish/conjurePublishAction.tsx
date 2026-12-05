// Module ID: 10756
// Function ID: 10757
// Name: conjurePublishAction
// Dependencies: [10747, 1113, 4338, 7797, 10729, 2]
// Exports: conjurePublishButtonState

// Module 10756 (conjurePublishAction)
import intl4 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7797 */;
import conjurePreviewModes from "conjurePreviewModes" /* 10729 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10747 */;
import size from "module_2" /* 2 */;

function resolveConjurePublishAction(input) {
  let appChannelName;
  let appChannelPending;
  let botInGuild;
  let installScope;
  let integrationStatus;
  let intl2;
  let preview_ready;
  let prop;
  let prop1;
  let prop3;
  let status;
  let str4;
  let tmp27;
  let tmp28;
  let tmp32;
  let usesAppChannels;
  ({ installScope, integrationStatus, status } = input);
  if (status == null) {
    status = { publishState: "not_live", surface: null, previewAppChannels: [] };
    const obj = { publishState: "not_live", surface: null, previewAppChannels: [] };
  }
  let tmp = status;
  if ("live_current" === status.publishState) {
    tmp = status;
    if (input.liveNameOutdated) {
      const obj2 = { publishState: "live_outdated" };
      const merged = Object.assign(status);
      tmp = obj2;
    }
  }
  const obj3 = { status: tmp };
  const merged1 = Object.assign(input);
  const status2 = obj3.status;
  let tmp6 = "guild" !== obj3.installScope;
  ({ appChannelName, appChannelPending, usesAppChannels, botInGuild } = obj3);
  if (!tmp6) {
    tmp6 = null == status2;
  }
  if (!tmp6) {
    const obj4 = ConjurePublishTypes;
    tmp6 = !obj4.isConjureLive(status2.publishState);
  }
  let tmp9 = !tmp6;
  if (tmp9) {
    let tmp10 = false === botInGuild;
    if (!tmp10) {
      tmp10 = "activity" === status2.surface && usesAppChannels && null == appChannelName && true !== appChannelPending;
      const tmp11 = "activity" === status2.surface && usesAppChannels && null == appChannelName && true !== appChannelPending;
    }
    tmp9 = tmp10;
  }
  let str3 = input.guildName;
  let formatResult = null;
  if ("guild" === input.installScope) {
    formatResult = null;
    if (false === tmp12) {
      const intl = intl4.intl;
      const format = intl.format;
      const N4NkyR = _modDef4338.N4NkyR;
      if (str3 == null) {
        str3 = "";
      }
      const obj5 = { server: str3 };
      formatResult = format(N4NkyR, obj5);
    }
  }
  const obj6 = conjureBotPermissions;
  const result = obj6.approvesConjureProjectPermissions(integrationStatus);
  let result1 = !result;
  if (result1) {
    const obj7 = { installScope, previewReady: true === preview_ready, integrationInstalled: prop, botPermissionsChanged: true === prop1 };
    preview_ready = undefined;
    const requiresPermissionReview = conjurePreviewModes.requiresPermissionReview;
    conjurePreviewModes;
    if (integrationStatus != null) {
      preview_ready = integrationStatus.preview_ready;
    }
    prop = undefined;
    if (integrationStatus != null) {
      prop = integrationStatus.integration_installed;
    }
    if (prop == null) {
      prop = null;
    }
    prop1 = undefined;
    if (integrationStatus != null) {
      prop1 = integrationStatus.bot_permissions_changed;
    }
    result1 = requiresPermissionReview(obj7);
  }
  const obj8 = { label: intl2.string(_modDef4338["120EFN"]), intent: str4, permissionsChanged: result1, isUpdate: "live_outdated" === tmp.publishState && !tmp9, upToDate: tmp27, disabledReason: formatResult, confirmReason: tmp28, missingSurface: tmp32, pendingBotPermissions: prop3 };
  intl2 = tmp17(1113).intl;
  str4 = "publish";
  if (result1) {
    str4 = "consent_then_publish";
  }
  if (result1) {
    let prop2;
    if (integrationStatus != null) {
      prop2 = integrationStatus.bot_permissions_changed;
    }
    result1 = true === prop2;
  }
  tmp28 = null;
  tmp27 = ("live_current" === tmp.publishState || "live_auto_synced" === tmp.publishState) && !tmp9;
  if (null == formatResult) {
    let str6 = input.guildName;
    let format2Result = null;
    if ("guild" === input.installScope) {
      format2Result = null;
      if (tmp30) {
        format2Result = null;
        if (false === tmp29) {
          const intl3 = tmp17(1113).intl;
          const format2 = intl3.format;
          const eHYXFg = _modDef4338.eHYXFg;
          if (str6 == null) {
            str6 = "";
          }
          const obj9 = { server: str6 };
          format2Result = format2(eHYXFg, obj9);
        }
      }
    }
    tmp28 = format2Result;
  }
  tmp32 = null;
  if (tmp9) {
    let str9 = "bot";
    if ("activity" === tmp.surface) {
      str9 = "bot";
      if (false !== input.botInGuild) {
        str9 = "channel";
      }
    }
    tmp32 = str9;
  }
  prop3 = null;
  if ("guild" === installScope) {
    prop3 = input.allowableBotPermissions;
  }
  return obj8;
}
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishAction.tsx");

export { resolveConjurePublishAction };
export function conjurePublishButtonState(memo, canPublish) {
  let publishState;
  const status = memo.status;
  if (status != null) {
    publishState = status.publishState;
  }
  if (canPublish.canPublish) {
    if (null != memo.installScope) {
      if (null != publishState) {
        if ("nothing_built" !== publishState) {
          if (canPublish.publishing) {
            return "publishing";
          } else {
            let str2 = "action_needed";
            const tmp2 = resolveConjurePublishAction(memo);
            if (tmp2.upToDate) {
              str2 = "action_needed";
              if (!tmp3) {
                str2 = "action_needed";
                if (null == tmp4) {
                  str2 = "action_needed";
                  if (!canPublish.awaitingApproval) {
                    str2 = "action_needed";
                    if (!canPublish.ownerInstallMissing) {
                      let str3 = "up_to_date";
                      if ("live_auto_synced" === publishState) {
                        str3 = "auto_synced";
                      }
                      str2 = str3;
                    }
                  }
                }
              }
            }
            return str2;
          }
        }
      }
    }
  }
  return "hidden";
}
