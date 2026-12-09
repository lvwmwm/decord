// Module ID: 20247
// Function ID: 20248
// Name: ExplicitMediaManagerUtils
// Dependencies: [8240, 2]
// Exports: hasAttachmentsEmbedsComponentsOrSnapshots, shouldJitterMessageScan

// Module 20247 (ExplicitMediaManagerUtils)
import ThreadMembersStore from "ThreadMembersStore" /* 8240 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/ExplicitMediaManagerUtils.tsx");

export function hasAttachmentsEmbedsComponentsOrSnapshots(message) {
  if (null == message) {
    return false;
  } else {
    const obj = "messageSnapshots" in message ? message.messageSnapshots : message.message_snapshots;
    let tmp = null != message.attachments;
    if (tmp) {
      tmp = message.attachments.length > 0;
    }
    if (!tmp) {
      let tmp2 = null != message.embeds;
      if (tmp2) {
        tmp2 = message.embeds.length > 0;
      }
      tmp = tmp2;
    }
    if (!tmp) {
      let tmp3 = null != message.components;
      if (tmp3) {
        tmp3 = message.components.length > 0;
      }
      tmp = tmp3;
    }
    if (!tmp) {
      let tmp4 = null != obj;
      if (tmp4) {
        let someResult;
        if (obj != null) {
          someResult = obj.some((message) => {
            message = message.message;
            let tmp = null != message.attachments && message.attachments.length > 0;
            if (!tmp) {
              tmp = null != message.embeds && message.embeds.length > 0;
              const tmp2 = null != message.embeds && message.embeds.length > 0;
            }
            if (!tmp) {
              tmp = null != message.components && message.components.length > 0;
              const tmp3 = null != message.components && message.components.length > 0;
            }
            return tmp;
          });
        }
        tmp4 = someResult;
      }
      tmp = tmp4;
    }
    return tmp;
  }
}
export function shouldJitterMessageScan(channel) {
  if (null == channel) {
    return true;
  } else if (null == channel.getGuildId()) {
    return false;
  } else if (channel.isThread()) {
    let memberCount = ThreadMembersStore.getMemberCount(channel.id);
    if (memberCount == null) {
      memberCount = channel.memberCount;
    }
    return null == memberCount || memberCount >= 50;
  } else {
    return true;
  }
}
