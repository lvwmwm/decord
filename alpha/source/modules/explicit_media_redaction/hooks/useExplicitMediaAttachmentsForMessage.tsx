// Module ID: 12574
// Function ID: 12575
// Name: useExplicitMediaAttachmentsForMessage
// Dependencies: [6333, 563, 11441, 8847, 8852, 2]
// Exports: useHasReportableMediaForMessage, useRedactableComponentMediaForMessage, useRedactableMediaAttachmentsForMessage, useRedactableMediaEmbedsForMessage

// Module 12574 (useExplicitMediaAttachmentsForMessage)
import ObscuredMediaUtils from "ObscuredMediaUtils" /* 8847 */;
import ExplicitMediaRedactionModels from "ExplicitMediaRedactionModels" /* 8852 */;
import MessageStore from "MessageStore" /* 6333 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const f106229 = () => MessageStore.getMessage(closure_0, closure_1);
const f106232 = () => MessageStore.getMessage(closure_0, closure_1);
const f106235 = () => MessageStore.getMessage(closure_0, closure_1);
let result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useExplicitMediaAttachmentsForMessage.tsx");

export function useRedactableMediaAttachmentsForMessage(channelId, messageId, attachmentId) {
  _require = channelId;
  dependencyMap = messageId;
  let closure_2 = attachmentId;
  const items = [closure_2];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f106229);
  const obj3 = require("useContentHarmTypes");
  let closure_3 = obj3.useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    return [];
  } else {
    const tmp = undefined !== attachmentId ? ((url) => url.url === attachmentId || url.id === tmp) : ((media) => {
      const obj = ObscuredMediaUtils;
      const obj2 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Attachment, media };
      return obj.isMediaObscuredForHarmTypes(obj2, closure_3);
    });
    const attachments = stateFromStores.getContentMessage().attachments;
    return attachments.filter(tmp);
  }
}
export function useRedactableMediaEmbedsForMessage(channelId, messageId, embedId) {
  _require = channelId;
  dependencyMap = messageId;
  let closure_2 = embedId;
  const items = [closure_2];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f106232);
  const obj2 = require("useContentHarmTypes");
  let closure_3 = obj2.useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    return [];
  } else {
    let found;
    if (stateFromStores != null) {
      const embeds = stateFromStores.embeds;
      if (embeds != null) {
        found = embeds.filter(tmp2);
      }
    }
    if (found == null) {
      found = [];
    }
    return found;
  }
}
export function useRedactableComponentMediaForMessage(arg0, arg1, arg2) {
  let closure_0;
  let closure_1;
  _require = arg0;
  dependencyMap = arg1;
  let closure_2 = arg2;
  const items = [closure_2];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f106235);
  const obj3 = require("useContentHarmTypes");
  let closure_3 = obj3.useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  const tmp = _require;
  if (null == stateFromStores) {
    return [];
  } else {
    let closure_4 = undefined !== arg2 ? ((url) => url.url === closure_2) : ((media) => {
      const obj = closure_0(closure_1[3]);
      const obj2 = { type: closure_0(closure_1[4]).ObscuredMediaTypes.GenericMedia, media };
      return obj.isMediaObscuredForHarmTypes(obj2, closure_3);
    });
    const tmpResult = tmp(8847);
    const result = tmpResult.findMessageComponentMedia(stateFromStores.getContentMessage());
    return result.filter((attachmentId) => {
      const tmp = null != attachmentId.attachmentId && f106237(attachmentId);
      return tmp;
    });
  }
}
export function useHasReportableMediaForMessage(arg0, arg1) {
  let closure_0;
  let closure_1;
  let items1;
  let items3;
  let items5;
  _require = arg0;
  dependencyMap = arg1;
  let tmp = _require;
  let obj = require("useStateFromStores");
  const items = [MessageStore];
  const stateFromStores = obj.useStateFromStores(items, f106229);
  const obj3 = require("useContentHarmTypes");
  let closure_3 = obj3.useEnabledHarmTypesBitmaskForMessage(stateFromStores);
  if (null == stateFromStores) {
    items1 = [];
  } else {
    const attachments = stateFromStores.getContentMessage().attachments;
    items1 = attachments.filter((media) => {
      const obj = ObscuredMediaUtils;
      const obj2 = { type: ExplicitMediaRedactionModels.ObscuredMediaTypes.Attachment, media };
      return obj.isMediaObscuredForHarmTypes(obj2, closure_3);
    });
  }
  _require = arg0;
  dependencyMap = arg1;
  const items2 = [MessageStore];
  const tmpResult = tmp(563);
  const stateFromStores1 = tmpResult.useStateFromStores(items2, f106232);
  const tmpResult5 = tmp(11441);
  closure_3 = tmpResult5.useEnabledHarmTypesBitmaskForMessage(stateFromStores1);
  if (null == stateFromStores1) {
    items3 = [];
  } else {
    items3 = undefined;
    if (stateFromStores1 != null) {
      const embeds = stateFromStores1.embeds;
      if (embeds != null) {
        items3 = embeds.filter((media) => {
          const obj = closure_0(closure_1[3]);
          const obj2 = { type: closure_0(closure_1[4]).ObscuredMediaTypes.Embed, media };
          return obj.isMediaObscuredForHarmTypes(obj2, closure_3);
        });
      }
    }
    if (items3 == null) {
      items3 = [];
    }
  }
  _require = arg0;
  dependencyMap = arg1;
  const items4 = [MessageStore];
  const tmpResult6 = tmp(563);
  const stateFromStores2 = tmpResult6.useStateFromStores(items4, f106235);
  const tmpResult7 = tmp(11441);
  closure_3 = tmpResult7.useEnabledHarmTypesBitmaskForMessage(stateFromStores2);
  if (null == stateFromStores2) {
    items5 = [];
  } else {
    const f106237 = (media) => {
      const obj = closure_0(closure_1[3]);
      const obj2 = { type: closure_0(closure_1[4]).ObscuredMediaTypes.GenericMedia, media };
      return obj.isMediaObscuredForHarmTypes(obj2, closure_3);
    };
    const tmpResult8 = tmp(8847);
    const result = tmpResult8.findMessageComponentMedia(stateFromStores2.getContentMessage());
    items5 = result.filter((attachmentId) => {
      const tmp = null != attachmentId.attachmentId && f106237(attachmentId);
      return tmp;
    });
  }
  return items1.length > 0 || items3.length > 0 || items5.length > 0;
}
