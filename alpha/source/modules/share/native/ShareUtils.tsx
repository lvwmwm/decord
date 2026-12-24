// Module ID: 15821
// Function ID: 15822
// Name: ShareUtils
// Dependencies: [5, 8451, 5403, 6735, 6116, 6138, 10184, 8476, 6733, 8830, 10170, 6228, 2]
// Exports: getSharedAttachmentUploadItem, sendShareMessage, showInformationToast

// Module 15821 (ShareUtils)
import MessageConstants from "MessageConstants" /* 5403 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6138 */;
import UploadPlatform from "UploadPlatform" /* 6735 */;
import DraftStore from "DraftStore" /* 8451 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size_mod from "module_2" /* 2 */;

let obj = function _sendShareMessage() {
  obj = _asyncToGenerator(async function(arg0) {
    let c0;
    let c1;
    let c2;
    let c5;
    let closure_3;
    let user;
    let closure_0 = arg0;
    c2 = 0;
    ({ attachments: c0, channel: c1, comment: c2 } = closure_0);
    await "formatToPlainString";
    const id = user.id;
    const attachmentsToUpload = c0.map((uri) => {
      size = { uri: uri.uri, originalUri: uri.uri, mimeType: uri.mimeType, filename: uri.name, platform: closure_0(c2[3]).UploadPlatform.REACT_NATIVE, width: null, height: null, preTranscodeSourceSize: null };
      const CloudUpload = closure_0(c2[8]).CloudUpload;
      ({ width: obj.width, height: obj.height, originalSize: obj.preTranscodeSourceSize } = uri);
      const cloudUpload = new CloudUpload(size, guildId.id);
      let flag = uri.spoiler;
      if (flag == null) {
        flag = false;
      }
      cloudUpload.spoiler = flag;
      let description = uri.description;
      if (description == null) {
        description = null;
      }
      cloudUpload.description = description;
      return cloudUpload;
    });
    user = c2;
    const parse = closure_131_1(closure_131_2[9]).parse;
    const tmp43 = closure_131_1(closure_131_2[9]);
    const tmp44 = user;
    if (c2 == null) {
      user = "";
    }
    let closure_5 = parse(tmp44, user);
    if (attachmentsToUpload.length > 0) {
      let obj3 = closure_131_1(closure_131_2[6]);
      obj3.clearAll(id, closure_131_4.ChannelMessage);
    }
    const self = this;
    const self2 = this;
    const future = new closure_131_0(closure_131_2[10]).Future();
    let obj4 = closure_131_1(closure_131_2[11]);
    const obj7 = {
      location: closure_131_5.SHARE_MODAL,
      doNotNotifyOnError: true,
      attachmentsToUpload,
      onAttachmentUploadError(file, code, reason) {
        obj = { uploadError: { file, guildId: guildId.getGuildId(), code, reason } };
        ({ file, guildId: guildId.getGuildId(), code, reason });
        closure_1_6.reject(obj);
        const obj3 = guildId(c2[6]);
        const obj4 = { channelId, uploads, draftType: uploads.ChannelMessage, resetState: true };
        obj3.setUploads(obj4);
        const obj5 = guildId(c2[7]);
        obj5.saveDraft(channelId, closure_1_2, uploads.ChannelMessage);
      }
    };
    let flag = false;
    await obj4.sendMessage(user.id, closure_5, false, obj7);
    future.resolve(undefined);
    return future.promise;
  });
  return obj(...arguments);
};
const DraftType = DraftStore.DraftType;
const MessageSendLocation = MessageConstants.MessageSendLocation;
let size = size_mod;
const result = size.fileFinishedImporting("modules/share/native/ShareUtils.tsx");

export function getSharedAttachmentUploadItem(attachment) {
  size = { uri: attachment.uri, originalUri: attachment.uri, mimeType: attachment.mimeType, filename: attachment.name, platform: UploadPlatform.UploadPlatform.REACT_NATIVE, width: attachment.width, height: attachment.height, preTranscodeSourceSize: attachment.originalSize };
  return size;
}
export function showInformationToast(intl) {
  const open = ToastActionCreatorsDefault.open;
  obj = { text: intl, icon: CircleInformationIcon.CircleInformationIcon };
  ToastActionCreatorsDefault;
  const combined = "INFORMATION_TOAST-" + intl;
  open(combined, obj);
}
export function sendShareMessage() {
  return obj(...arguments);
}
