// Module ID: 11912
// Function ID: 11913
// Name: ChannelUploadPreviewActionSheet
// Dependencies: [19, 8449, 8456, 21, 11913, 11914, 38, 6735, 11915, 7861, 10181, 11950, 2]
// Exports: default

// Module 11912 (ChannelUploadPreviewActionSheet)
import Fragment from "Fragment" /* 21 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import DraftStore from "DraftStore" /* 8449 */;
import UploadAttachmentActionCreatorsDefault from "UploadAttachmentActionCreators" /* 10181 */;
import AddImageDescriptionModalActionCreators from "AddImageDescriptionModalActionCreators" /* 11950 */;
import react from "react" /* 19 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8456 */;
import size from "module_2" /* 2 */;

const DraftType = DraftStore.DraftType;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/media_uploads/native/ChannelUploadPreviewActionSheet.tsx");

export default function ChannelUploadPreviewActionSheet(channelId) {
  let tmp9;
  channelId = channelId.channelId;
  let upload = channelId.upload;
  let merged = Object.assign(channelId, Object.assign({ channelId: 0, upload: 0 }));
  let item;
  const tmp2 = upload(item[4])(channelId, upload);
  const tmp3 = upload(item[5])(channelId, upload);
  const tmp4 = upload(item[6]);
  tmp4(upload.item.platform === channelId(item[7]).UploadPlatform.REACT_NATIVE, "Upload must be a React Native upload item.");
  item = upload.item;
  let obj = {
    upload,
    spoiler: upload.spoiler,
    analyticsLocation: upload(item[9]).CHANNEL_UPLOAD_PREVIEW,
    onUpdate(arg0) {
      const id = upload.id;
      const obj = { location: AnalyticsLocationDefault.CHANNEL_UPLOAD_PREVIEW };
      const update = UploadAttachmentActionCreatorsDefault.update;
      const ChannelMessage = DraftType.ChannelMessage;
      UploadAttachmentActionCreatorsDefault;
      const merged = Object.assign(arg0);
      return update(channelId, id, ChannelMessage, obj);
    },
    onAddDescription() {
      let description;
      let user;
      upload = UploadAttachmentStore.getUpload(channelId, upload.id, DraftType.ChannelMessage);
      let obj = {
        source: item,
        initialValue: description,
        onSave(description) {
          const id = user.id;
          const ChannelMessage = DraftType.ChannelMessage;
          const obj = { description, location: upload(item[9]).CHANNEL_UPLOAD_PREVIEW };
          const update = upload(item[10]).update;
          upload(item[10]);
          const merged = Object.assign(upload.getUpload(channelId, user.id, DraftType.ChannelMessage));
          return update(channelId, id, ChannelMessage, obj);
        }
      };
      description = undefined;
      const openImageDescriptionModal = AddImageDescriptionModalActionCreators.openImageDescriptionModal;
      AddImageDescriptionModalActionCreators;
      if (upload != null) {
        description = upload.description;
      }
      const result = openImageDescriptionModal(obj);
    },
    onSetThumbnail: tmp9
  };
  const tmp7 = upload(item[8]);
  const merged1 = Object.assign(merged);
  tmp9 = undefined;
  const tmp6 = jsx;
  if (tmp2) {
    tmp9 = tmp3;
  }
  return tmp6(tmp7, obj);
};
