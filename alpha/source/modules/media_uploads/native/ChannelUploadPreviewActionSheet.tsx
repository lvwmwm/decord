// Module ID: 11578
// Function ID: 11579
// Name: ChannelUploadPreviewActionSheet
// Dependencies: [19, 8362, 8369, 21, 11579, 11580, 38, 6655, 11581, 10077, 11616, 2]
// Exports: default

// Module 11578 (ChannelUploadPreviewActionSheet)
import Fragment from "Fragment" /* 21 */;
import DraftStore from "DraftStore" /* 8362 */;
import UploadAttachmentActionCreatorsDefault from "UploadAttachmentActionCreators" /* 10077 */;
import AddImageDescriptionModalActionCreators from "AddImageDescriptionModalActionCreators" /* 11616 */;
import react from "react" /* 19 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8369 */;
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
    onUpdate(arg0) {
      const obj = UploadAttachmentActionCreatorsDefault;
      return obj.update(channelId, upload.id, DraftType.ChannelMessage, arg0);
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
          const obj = { description };
          const update = upload(item[9]).update;
          upload(item[9]);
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
