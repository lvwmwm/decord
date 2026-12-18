// Module ID: 15622
// Function ID: 15623
// Name: EditableShareAttachments
// Dependencies: [5, 19, 21, 5327, 6664, 15623, 10095, 7789, 6676, 11598, 11603, 5764, 11596, 2]
// Exports: default

// Module 15622 (EditableShareAttachments)
import Fragment from "Fragment" /* 21 */;
import UploadDefault from "Upload" /* 6664 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7789 */;
import MediaDraftAnalytics from "MediaDraftAnalytics" /* 10095 */;
import ShareUtils from "ShareUtils" /* 15623 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4;

function EditableShareAttachmentTile(attachment) {
  let fn;
  let tmp7;
  attachment = attachment.attachment;
  const onUpdate = attachment.onUpdate;
  let onRemove = attachment.onRemove;
  const onEditDescription = attachment.onEditDescription;
  const appEntryKey = attachment.appEntryKey;
  const disabled = attachment.disabled;
  closure_6 = appEntryKey.useRef(0);
  const items = [attachment, disabled];
  const effect = appEntryKey.useEffect(() => {
    let ref;
    return () => {
      ref.current = ref.current + 1;
    };
  }, items);
  const items1 = [attachment];
  const memo = appEntryKey.useMemo(() => {
    const obj = { id: attachment.id };
    const tmp = UploadDefault;
    const obj2 = ShareUtils;
    const merged = Object.assign(obj2.getSharedAttachmentUploadItem(attachment));
    const tmp3 = new tmp(obj);
    let flag = attachment.spoiler;
    const tmp2 = attachment;
    if (flag == null) {
      flag = false;
    }
    tmp3.spoiler = flag;
    let description = tmp2.description;
    if (description == null) {
      description = null;
    }
    tmp3.description = description;
    return tmp3;
  }, items1);
  const items2 = [, , ];
  ({ id: arr3[0], name: arr3[1] } = attachment);
  items2[2] = onUpdate;
  const callback = appEntryKey.useCallback((uri) => {
    let name;
    size = { uri: uri.uri, name, mimeType: null, width: null, height: null, originalSize: "fileFinishedImporting" };
    name = uri.filename;
    const id = attachment.id;
    const tmp = onUpdate;
    if (name == null) {
      name = attachment.name;
    }
    ({ mimeType: obj.mimeType, width: obj.width, height: obj.height } = uri);
    tmp(id, size);
  }, items2);
  const items3 = [attachment, memo, onUpdate];
  const callback1 = appEntryKey.useCallback((spoiler2) => {
    const obj = MediaDraftAnalytics;
    const result = obj.trackMediaDraftUpdate(memo, spoiler2, AnalyticsLocationDefault.SHARE_SHEET);
    onUpdate(attachment.id, spoiler2);
  }, items3);
  const items4 = [appEntryKey, memo, callback1, attachment, onRemove, callback, onEditDescription, disabled];
  const callback2 = appEntryKey.useCallback(onEditDescription(function*(arg0, value) {
    let closure_1;
    let closure_2;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let spoiler;
        let obj6;
        let upload;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            spoiler = undefined;
            size = undefined;
            onRemove = undefined;
            obj6 = undefined;
            upload = undefined;
            const tmp64 = disabled;
            if (!tmp64) {
              const sum = ref.current + 1;
              ref.current = sum;
              spoiler = sum;
              let obj2 = spoiler(onRemove[5]);
              size = obj2.getSharedAttachmentUploadItem(attachment);
              const tmp20 = spoiler(onRemove[8]);
              const uri = size.uri;
              let width;
              const getImageDimensionsIfMissing = tmp20.getImageDimensionsIfMissing;
              if (!memo.isImage) {
                width = size.width;
              }
              let height;
              if (!memo.isImage) {
                height = size.height;
              }
              c3 = 1;
              c4 = 1;
              const obj5 = { value: getImageDimensionsIfMissing(uri, width, height, size.filename), done: false };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          let obj = { value, done: true };
          return obj;
        } else {
          onRemove = value;
          if (spoiler === closure_130_6.current) {
            obj6 = { id: closure_130_0.id };
            const merged = Object.assign(size);
            const merged1 = Object.assign(onRemove);
            const self = this;
            const self2 = this;
            const tmp49 = new tmp(onRemove[4])(obj6);
            upload = tmp49;
            upload.spoiler = closure_130_7.spoiler;
            upload.description = closure_130_7.description;
            const obj7 = {
              type: "share",
              source: spoiler(onRemove[10]).MediaDraftActionsSource.DRAFT_ATTACHMENT,
              appEntryKey: closure_130_4,
              upload,
              analyticsLocation: tmp(onRemove[7]).SHARE_SHEET,
              spoiler,
              onUpdate: closure_130_9,
              onRemove: closure_130_2,
              onEdit: closure_130_8,
              onAddDescription() {
                        let obj = onUpdate(onRemove[11]);
                        obj.hideActionSheet();
                        const obj2 = {
                          source,
                          initialValue: description.description,
                          onSave(description) {
                            const obj = { description };
                            return closure_1_9(obj);
                          }
                        };
                        source(obj2);
                      }
            };
            const tmp56 = tmp(onRemove[9]);
            spoiler = closure_130_0.spoiler ?? false;
            tmp56(obj7);
          }
        }
        c4 = 3;
        return { value: "JSON", done: null };
      } catch (tmp29) {
        c4 = 3;
        throw tmp29;
      }
    }
  }), items4);
  let obj = { upload: memo, onPress: tmp7, onRemove: fn };
  tmp7 = undefined;
  const UploadAttachmentTile = attachment(onRemove[12]).UploadAttachmentTile;
  const tmp6 = disabled;
  if (!disabled) {
    if (memo.isImage) {
      tmp7 = callback2;
    }
  }
  fn = undefined;
  if (!disabled) {
    fn = () => onRemove(attachment.id);
  }
  return tmp6(UploadAttachmentTile, obj);
}
const jsx = Fragment.jsx;
let closure_6 = createStyles.createStyles({ carousel: { marginBottom: 0 } });
let size = size_mod;
let result = size.fileFinishedImporting("modules/share/native/EditableShareAttachments.tsx");

export default function EditableShareAttachments(attachments) {
  let closure_0;
  attachments = attachments.attachments;
  _require = Object.assign(attachments, Object.assign({ attachments: 0 }));
  closure_6();
  const ImageCarouselRow = require("ImageCarousel").ImageCarouselRow;
  return <ImageCarouselRow visible={attachments.length > 0} scrollToEndOnAdd={false} style={closure_6().carousel}>{attachments.map((attachment) => {
    const merged = Object.assign(closure_0);
    return <EditableShareAttachmentTile key={arg0.id} attachment={arg0} />;
  })}</ImageCarouselRow>;
};
