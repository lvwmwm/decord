// Module ID: 11084
// Function ID: 11085
// Name: conjurePublishAction
// Dependencies: [11049, 1114, 4499, 7989, 11085, 2]
// Exports: conjurePublishActionLabel, conjurePublishButtonState

// Module 11084 (conjurePublishAction)
import intl4 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7989 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11049 */;
import conjurePreviewModes from "conjurePreviewModes" /* 11085 */;
import size from "module_2" /* 2 */;

function resolveConjurePublishAction(input) {
  let appChannelName;
  let appChannelPending;
  let botInGuild;
  let installScope;
  let integrationStatus;
  let preview_ready;
  let prop;
  let prop1;
  let prop3;
  let status;
  let str5;
  let stringResult;
  let tmp28;
  let tmp33;
  let tmp34;
  let tmp38;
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
      const N4NkyR = _modDef4499.N4NkyR;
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
  let tmp25 = tmp9;
  if (!tmp25) {
    tmp25 = "user" === installScope && input.ownerInstallMissing;
  }
  const tmp17Result2 = ConjurePublishTypes;
  const tmp27 = tmp17Result2.isConjureLive(tmp.publishState) && !tmp25;
  const intl2 = tmp17(1114).intl;
  const string = intl2.string;
  if (tmp27) {
    stringResult = string(_modDef4499["120EFN"]);
    tmp28 = importDefault;
  } else {
    let HC4Z7C;
    if ("guild" === installScope) {
      HC4Z7C = _modDef4499.eayJhs;
      tmp28 = importDefault;
    } else {
      tmp28 = importDefault;
      HC4Z7C = _modDef4499.HC4Z7C;
    }
    stringResult = string(HC4Z7C);
  }
  const obj8 = { label: stringResult, intent: str5, permissionsChanged: result1, isUpdate: "live_outdated" === tmp.publishState && !tmp25, adds: !tmp27, upToDate: tmp33, disabledReason: formatResult, confirmReason: tmp34, missingSurface: tmp38, pendingBotPermissions: prop3 };
  str5 = "publish";
  if (result1) {
    str5 = "consent_then_publish";
  }
  if (result1) {
    let prop2;
    if (integrationStatus != null) {
      prop2 = integrationStatus.bot_permissions_changed;
    }
    result1 = true === prop2;
  }
  tmp34 = null;
  tmp33 = ("live_current" === tmp.publishState || "live_auto_synced" === tmp.publishState) && !tmp25;
  if (null == formatResult) {
    let str7 = input.guildName;
    let format2Result = null;
    if ("guild" === input.installScope) {
      format2Result = null;
      if (tmp36) {
        format2Result = null;
        if (false === tmp35) {
          const intl3 = tmp17(1114).intl;
          const format2 = intl3.format;
          const eHYXFg = tmp28(4499).eHYXFg;
          if (str7 == null) {
            str7 = "";
          }
          const obj9 = { server: str7 };
          format2Result = format2(eHYXFg, obj9);
        }
      }
    }
    tmp34 = format2Result;
  }
  tmp38 = null;
  if (tmp9) {
    let str10 = "bot";
    if ("activity" === tmp.surface) {
      str10 = "bot";
      if (false !== input.botInGuild) {
        str10 = "channel";
      }
    }
    tmp38 = str10;
  }
  prop3 = null;
  if ("guild" === installScope) {
    prop3 = input.allowableBotPermissions;
  }
  return obj8;
}
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishAction.tsx");

export function conjurePublishActionLabel(arg0, arg1) {
  let stringResult;
  const intl = intl4.intl;
  const string = intl.string;
  const tmp2 = arg1;
  if (tmp2) {
    stringResult = string(_modDef4499["120EFN"]);
  } else {
    let HC4Z7C;
    if ("guild" === arg0) {
      HC4Z7C = _modDef4499.eayJhs;
    } else {
      HC4Z7C = _modDef4499.HC4Z7C;
    }
    stringResult = string(HC4Z7C);
  }
  return stringResult;
}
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
        if ("nothing_built" === publishState) {
          let str6 = "hidden";
          if (canPublish.awaitingApproval) {
            str6 = "action_needed";
          }
          return str6;
        } else if (canPublish.publishing) {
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
                  let str3 = "up_to_date";
                  if ("live_auto_synced" === publishState) {
                    str3 = "auto_synced";
                  }
                  str2 = str3;
                }
              }
            }
          }
          return str2;
        }
      }
    }
  }
  return "hidden";
}
