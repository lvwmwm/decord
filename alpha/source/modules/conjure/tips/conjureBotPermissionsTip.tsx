// Module ID: 19172
// Function ID: 19173
// Name: conjureBotPermissionsTip
// Dependencies: [1083, 2]
// Exports: allowableTipBotPermissions, botPermissionsHintCopy, isBotPermissionsReviewPending, resolveBotPermissionsTip

// Module 19172 (conjureBotPermissionsTip)
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import size from "module_2" /* 2 */;

function resolveBotPermissionsTip(settledTurn) {
  let canSend;
  let isPublishing;
  let pendingBotPermissions;
  let publish;
  let str = null;
  if (null != settledTurn.settledTurn) {
    ({ publish, isPublishing } = settledTurn);
    let tmp = !isPublishing;
    ({ pendingBotPermissions, canSend } = settledTurn);
    if (!isPublishing) {
      let state;
      if (publish != null) {
        state = publish.state;
      }
      tmp = "publishing" !== state;
    }
    if (tmp) {
      tmp = null != pendingBotPermissions;
    }
    if (tmp) {
      const publish2 = settledTurn.publish;
      let tmp3 = null;
      if (!settledTurn.isPublishing) {
        let state1;
        if (publish2 != null) {
          state1 = publish2.state;
        }
        tmp3 = null;
        if ("publishing" !== state1) {
          let prop;
          if (publish2 != null) {
            prop = publish2.pendingBotPermissions;
          }
          if (prop == null) {
            prop = null;
          }
          tmp3 = prop;
        }
      }
      tmp = null != tmp3 || canSend;
    }
    str = null;
    if (tmp) {
      str = "hint";
    }
  }
  return str;
}
const result = size.fileFinishedImporting("modules/conjure/tips/conjureBotPermissionsTip.tsx");

export function allowableTipBotPermissions(context) {
  const publish = context.publish;
  let tmp = null;
  if (!context.isPublishing) {
    let state;
    if (publish != null) {
      state = publish.state;
    }
    tmp = null;
    if ("publishing" !== state) {
      let prop;
      if (publish != null) {
        prop = publish.pendingBotPermissions;
      }
      if (prop == null) {
        prop = null;
      }
      tmp = prop;
    }
  }
  return tmp;
}
export function isBotPermissionsReviewPending(publish) {
  let canSend;
  let isPublishing;
  let pendingBotPermissions;
  ({ publish, isPublishing } = publish);
  let tmp = !isPublishing;
  ({ pendingBotPermissions, canSend } = publish);
  if (!isPublishing) {
    let state;
    if (publish != null) {
      state = publish.state;
    }
    tmp = "publishing" !== state;
  }
  if (tmp) {
    tmp = null != pendingBotPermissions;
  }
  if (tmp) {
    const publish2 = publish.publish;
    let tmp6 = null;
    if (!publish.isPublishing) {
      let state1;
      if (publish2 != null) {
        state1 = publish2.state;
      }
      tmp6 = null;
      if ("publishing" !== state1) {
        let prop;
        if (publish2 != null) {
          prop = publish2.pendingBotPermissions;
        }
        if (prop == null) {
          prop = null;
        }
        tmp6 = prop;
      }
    }
    tmp = null != tmp6 || canSend;
  }
  return tmp;
}
export function botPermissionsHintCopy(context) {
  let canSend;
  let isPublishing;
  let pendingBotPermissions;
  let pendingBotPermissions2;
  let publish;
  let publish3;
  let turnedOffBotPermissions;
  ({ publish, isPublishing } = context);
  let tmp = !isPublishing;
  ({ pendingBotPermissions, canSend } = context);
  if (!isPublishing) {
    let state;
    if (publish != null) {
      state = publish.state;
    }
    tmp = "publishing" !== state;
  }
  if (tmp) {
    tmp = null != pendingBotPermissions;
  }
  if (tmp) {
    const publish2 = context.publish;
    let tmp6 = null;
    if (!context.isPublishing) {
      let state1;
      if (publish2 != null) {
        state1 = publish2.state;
      }
      tmp6 = null;
      if ("publishing" !== state1) {
        let prop;
        if (publish2 != null) {
          prop = publish2.pendingBotPermissions;
        }
        if (prop == null) {
          prop = null;
        }
        tmp6 = prop;
      }
    }
    tmp = null != tmp6 || canSend;
  }
  if (tmp) {
    if (context.canSend) {
      ({ pendingBotPermissions: pendingBotPermissions2, turnedOffBotPermissions, publish: publish3 } = context);
      let tmp12 = null;
      if (!context.isPublishing) {
        let state2;
        if (publish3 != null) {
          state2 = publish3.state;
        }
        tmp12 = null;
        if ("publishing" !== state2) {
          let prop1;
          if (publish3 != null) {
            prop1 = publish3.pendingBotPermissions;
          }
          if (prop1 == null) {
            prop1 = null;
          }
          tmp12 = prop1;
        }
      }
      if (null != pendingBotPermissions2) {
        let str5;
        if (null != turnedOffBotPermissions) {
          const equals = BigFlagUtilsAll.equals;
          BigFlagUtilsAll;
          const deserializer = BigFlagUtilsAll;
          deserializer.deserialize(pendingBotPermissions2);
          const deserializer2 = BigFlagUtilsAll;
          str5 = "turned_off";
        }
        return str5;
      }
      let str6 = "remove";
      if (null != tmp12) {
        let str7;
        if (null == pendingBotPermissions2) {
          str7 = "allow_or_remove";
          if (null == turnedOffBotPermissions) {
            str7 = "allow";
          }
        } else {
          const equals2 = BigFlagUtilsAll.equals;
          BigFlagUtilsAll;
          const deserializer3 = BigFlagUtilsAll;
          deserializer3.deserialize(tmp12);
          const deserializer4 = BigFlagUtilsAll;
          str7 = "allow_or_remove";
        }
        str6 = str7;
      }
      str5 = str6;
    } else {
      return "allow";
    }
  } else {
    return null;
  }
}
export { resolveBotPermissionsTip };
export const CONJURE_BOT_PERMISSIONS_TIP_BASE = { id: "bot_permissions", priority: 3, resolve: resolveBotPermissionsTip };
