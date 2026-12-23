// Module ID: 10179
// Function ID: 10180
// Name: UploadAttachmentActionCreators
// Dependencies: [8454, 572, 10180, 10181, 2]

// Module 10179 (UploadAttachmentActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import MediaDraftAnalytics from "MediaDraftAnalytics" /* 10181 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8454 */;
import size from "module_2" /* 2 */;

let set;

let obj = {
  popFirstFile(channelId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "UPLOAD_ATTACHMENT_POP_FILE", channelId };
    obj.dispatch(obj2);
  },
  addFiles(draftType) {
    let channelId;
    let files;
    ({ files, channelId } = draftType);
    draftType = draftType.draftType;
    const tmp = channelId;
    if (files.some(channelId(10180).itemNeedsImagePreConversion)) {
      function dispatch(files) {
        const obj = DispatcherDefault;
        const obj2 = { type: "UPLOAD_ATTACHMENT_ADD_FILES", channelId, files, draftType };
        obj.dispatch(obj2);
      }
      const allPromises = Promise.all(files.map(tmp(10180).maybePreConvertImageItem));
      allPromises.then(dispatch);
    } else {
      let obj = draftType(572);
      let obj2 = { type: "UPLOAD_ATTACHMENT_ADD_FILES", channelId, files, draftType };
      obj.dispatch(obj2);
    }
  },
  addFile(draftType) {
    let channelId;
    let file;
    let items;
    ({ file, channelId } = draftType);
    draftType = draftType.draftType;
    const allowOptimization = draftType.allowOptimization;
    let obj = channelId(allowOptimization[2]);
    const tmp = channelId;
    if (obj.itemNeedsImagePreConversion(file)) {
      function dispatch(result) {
        let items;
        const obj2 = { type: "UPLOAD_ATTACHMENT_ADD_FILES", channelId, files: items, draftType, allowOptimization };
        items = [result];
        const obj = DispatcherDefault;
        obj.dispatch(obj2);
      }
      const tmpResult = tmp(allowOptimization[2]);
      const result = tmpResult.maybePreConvertImageItem(file);
      result.then(dispatch);
    } else {
      let obj2 = draftType(tmp2[1]);
      const obj3 = { type: "UPLOAD_ATTACHMENT_ADD_FILES", channelId, files: items, draftType, allowOptimization };
      items = [file];
      obj2.dispatch(obj3);
    }
  },
  remove(channelId, id, draftType) {
    const obj = DispatcherDefault;
    const obj2 = { type: "UPLOAD_ATTACHMENT_REMOVE_FILE", channelId, id, draftType };
    obj.dispatch(obj2);
  },
  removeFiles(channelId, items3, InteractionModal) {
    const obj = DispatcherDefault;
    const obj2 = { type: "UPLOAD_ATTACHMENT_REMOVE_FILES", channelId, attachmentIds: items3, draftType: InteractionModal };
    obj.dispatch(obj2);
  },
  clearAll(channelId, draftType) {
    const obj = DispatcherDefault;
    const obj2 = { type: "UPLOAD_ATTACHMENT_CLEAR_ALL_FILES", channelId, draftType };
    obj.dispatch(obj2);
  },
  update(channelId, id, draftType, arg3) {
    let _location;
    let description;
    let filename;
    let spoiler;
    let thumbnail;
    ({ description, spoiler } = arg3);
    ({ filename, thumbnail, location: _location } = arg3);
    set = new Set(UploadAttachmentStore.getUploads(channelId, draftType));
    for (const item10022 of set) {
      if (item10022.id === id) {
        let obj = MediaDraftAnalytics;
        let obj2 = { spoiler, description };
        let result = obj.trackMediaDraftUpdate(tmp2, obj2, _location);
      }
      continue;
    }
    const obj3 = DispatcherDefault;
    const obj4 = { type: "UPLOAD_ATTACHMENT_UPDATE_FILE", channelId, id, filename, description, thumbnail, spoiler, draftType };
    obj3.dispatch(obj4);
  },
  setUploads(uploads) {
    let channelId;
    let draftType;
    let mapped;
    let resetState;
    uploads = uploads.uploads;
    ({ channelId, draftType, resetState } = uploads);
    const obj = { type: "UPLOAD_ATTACHMENT_SET_UPLOADS", channelId, uploads: mapped, draftType };
    mapped = uploads;
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    if (resetState) {
      mapped = uploads.map((resetState) => resetState.resetState());
    }
    dispatch(obj);
  },
  setFile(arg0) {
    let allowOptimization;
    let channelId;
    let draftType;
    let file;
    let id;
    ({ file, channelId, id, draftType, allowOptimization } = arg0);
    const obj = DispatcherDefault;
    obj.dispatch({ type: "UPLOAD_ATTACHMENT_SET_FILE", channelId, id, file, draftType, allowOptimization });
  }
};
let result = size.fileFinishedImporting("actions/UploadAttachmentActionCreators.tsx");

export default obj;
