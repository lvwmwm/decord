// Module ID: 11918
// Function ID: 11919
// Name: UploadPreviewActionSheet
// Dependencies: [32, 19, 17, 1071, 7819, 21, 5398, 575, 38, 6735, 1503, 1637, 5934, 11919, 5834, 6748, 11920, 1383, 1259, 10186, 6116, 6746, 7818, 7161, 5924, 5925, 9144, 11936, 7113, 7022, 11947, 1114, 7021, 11949, 6977, 11951, 5939, 6141, 2]
// Exports: default

// Module 11918 (UploadPreviewActionSheet)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import utils_UploadUtils from "utils/UploadUtils" /* 6746 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7819 */;
import MediaDraftAnalytics from "MediaDraftAnalytics" /* 10186 */;
import trackMediaDraftActionsOpened from "trackMediaDraftActionsOpened" /* 11919 */;
import MediaKeyboardUtils from "MediaKeyboardUtils" /* 11920 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let cropRect;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
({ Image: hasOwnProperty, View: metroRequire } = react_native);
const AnalyticEvents = Constants.AnalyticEvents;
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { contentContainer: { padding: 16 }, imageWrap: obj2, imageContainer: obj3 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, padding: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.md, width: "100%" };
createStyles = createStyles.createStyles;
obj3 = { overflow: "hidden", alignSelf: "center", borderRadius: nativeDefault.radii.md - nativeDefault.space.PX_4 };
let closure_11 = createStyles(obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_uploads/native/UploadPreviewActionSheet.tsx");

export default function UploadPreviewActionSheet(onAdd) {
  let _undefined;
  let c15;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isImage;
  let isThumbnail;
  let items6;
  let obj10;
  let obj4;
  let onSetThumbnail;
  let size1;
  let spoiler;
  let tmp18;
  onAdd = onAdd.onAdd;
  const onEdit = onAdd.onEdit;
  const onRemove = onAdd.onRemove;
  ({ onUpdate: _slicedToArray, onSetThumbnail, onClose: react, spoiler } = onAdd);
  const analyticsLocation = onAdd.analyticsLocation;
  let flag = onAdd.disableAddDescription;
  const onAddDescription = onAdd.onAddDescription;
  if (flag === undefined) {
    flag = false;
  }
  const upload = onAdd.upload;
  const source = onAdd.source;
  let isVideo;
  let width;
  c15 = undefined;
  const disableSpoiler = onAdd.disableSpoiler;
  let tmp = isVideo();
  let closure_9 = tmp;
  const id = upload.id;
  isVideo = upload.isVideo;
  ({ isImage, isThumbnail } = upload);
  const tmp2 = undefined !== isThumbnail && isThumbnail;
  const item = upload.item;
  let mimeType;
  if ("" !== upload.mimeType) {
    mimeType = upload.mimeType;
  }
  let tmp4 = onEdit;
  let tmp7 = onAdd;
  let tmp6 = onEdit(onRemove[8]);
  tmp6(item.platform === onAdd(onRemove[9]).UploadPlatform.REACT_NATIVE, "Upload must be a React Native upload item.");
  width = onEdit(onRemove[10])().width;
  const bottom = onEdit(onRemove[11])().bottom;
  const tmp9 = onEdit(onRemove[12])(() => {
    const obj = trackMediaDraftActionsOpened;
    const result = obj.trackMediaDraftActionsOpened(upload, source, analyticsLocation);
    return () => {
      if (closure_1_4 != null) {
        tmp();
      }
    };
  });
  let obj = react;
  const items = [width, item, tmp];
  size = react.useMemo(() => {
    let height;
    ({ height, width } = item);
    const width1 = Math.min(width, ACTION_SHEET_MAX_WIDTH) - 2 * closure_9.contentContainer.padding - 2 * closure_9.imageWrap.padding;
    if (null != height) {
      if (null != width) {
        if (0 !== height) {
          if (0 !== width) {
            const _Math = Math;
            const result = width1 / Math.max(width, height);
            size = { width: width * result, height: height * result };
            return size;
          }
        }
        return { width: 300, height: 300 };
      }
    }
    return { width: width1, height: width1 };
  }, items);
  const items1 = [onRemove, id];
  const items2 = [onAdd];
  const callback = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    if (onRemove != null) {
      tmp2(id);
    }
  }, items1);
  const items3 = [onEdit, item, mimeType, analyticsLocation];
  const callback1 = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    if (onAdd != null) {
      onAdd();
    }
  }, items2);
  const items4 = [isVideo, item];
  const callback2 = react.useCallback(() => {
    let tmp6;
    let tmp7;
    let tmp = onEdit;
    let obj = onEdit(onRemove[14]);
    obj.hideActionSheet();
    width = item.width;
    const height = item.height;
    let tmp4 = null != width;
    const uri = item.uri;
    if (tmp4) {
      tmp4 = null != height;
    }
    if (tmp4) {
      tmp4 = width > 0;
    }
    if (tmp4) {
      tmp4 = height > 0;
    }
    let closure_2 = tmp4;
    let c3 = false;
    let closure_4 = Date.now();
    size = { uri, freeStyleCropEnabled: true, width: tmp6, height: tmp7 };
    tmp6 = undefined;
    const launchCropper = tmp(tmp2[15]).launchCropper;
    tmp(onRemove[15]);
    if (null != width) {
      if (width > 0) {
        tmp6 = width;
      }
    }
    tmp7 = undefined;
    if (null != height) {
      if (height > 0) {
        tmp7 = height;
      }
    }
    const launchCropperResult = launchCropper(size);
    const nextPromise = launchCropperResult.then((cropRect) => {
      const diff = Date.now() - closure_4;
      let tmp6;
      let tmp7;
      const obj = MediaKeyboardUtils;
      const result = obj.cropResultToUploadItem(cropRect);
      if (closure_2) {
        cropRect = cropRect.cropRect;
        let tmp8;
        const tmp2Result = PlatformUtils;
        if (tmp2Result.isIOS()) {
          let tmp11 = width !== height;
          if (tmp11) {
            const _Math = Math;
            tmp11 = Math.abs(tmp9 / tmp10 - cropRect.height / cropRect.width) <= 0.1;
          }
          tmp8 = tmp11;
        }
        let tmp12 = !tmp8 && null != cropRect;
        if (tmp12) {
          tmp12 = width - cropRect.width > 3 || height - cropRect.height > 3;
          const tmp15 = width - cropRect.width > 3 || height - cropRect.height > 3;
        }
        tmp7 = tmp12;
        tmp6 = tmp8;
      }
      const obj2 = { outcome: "saved", cropped: tmp7, rotated: tmp6, mime_type: mimeType, duration_ms: diff, location: analyticsLocation };
      const obj3 = AnalyticsUtilsDefault;
      obj3.track(AnalyticEvents.MEDIA_DRAFT_EDITOR_SESSION_COMPLETED, obj2);
      c3 = true;
      const tmp17 = mimeType;
      const tmp18 = analyticsLocation;
      if (onEdit != null) {
        onEdit(result);
      }
      if (closure_2) {
        const obj4 = { cropped: tmp7, rotated: tmp6, mime_type: tmp17 };
        const tmp2Result2 = MediaDraftAnalytics;
        const result1 = tmp2Result2.trackMediaDraftEdited(obj4, tmp18);
      }
    });
    nextPromise.catch((error) => {
      const tmp = c3;
      if (!tmp) {
        let str = "error";
        const track = AnalyticsUtilsDefault.track;
        const MEDIA_DRAFT_EDITOR_SESSION_COMPLETED = AnalyticEvents.MEDIA_DRAFT_EDITOR_SESSION_COMPLETED;
        AnalyticsUtilsDefault;
        if ("E_PICKER_CANCELLED" === error.code) {
          str = "canceled";
        }
        const _Date = Date;
        const obj = { outcome: str, mime_type: mimeType, duration_ms: Date.now() - closure_4, location: analyticsLocation };
        track(MEDIA_DRAFT_EDITOR_SESSION_COMPLETED, obj);
      }
      if ("E_PICKER_CANCELLED" !== error.code) {
        const obj3 = { text: error.message, variant: "critical" };
        const obj2 = ToastActionCreatorsDefault;
        obj2.open("CROP_ERROR", obj3);
      }
    });
  }, items3);
  const memo = react.useMemo(() => {
    const getCaptionLabel = utils_UploadUtils.getCaptionLabel;
    utils_UploadUtils;
    const obj = utils_UploadUtils;
    return getCaptionLabel(obj.getType(item.uri), isVideo, item);
  }, items4);
  let tmp15 = !tmp2 && !disableSpoiler;
  let tmp22Result11 = null != onSetThumbnail;
  let tmp17 = _slicedToArray(obj.useState(undefined), 2);
  [tmp18, c15] = tmp17;
  let sum2;
  if (null != tmp18) {
    const sum = tmp18 + bottom;
    const sum1 = sum + tmp4(tmp5[7]).space.PX_32;
    sum2 = sum1 + tmp4(tmp5[7]).space.PX_16;
  }
  if (isImage) {
    isImage = null != onEdit;
  }
  let obj2 = { scrollable: true, startHeight: sum2, children: null };
  const BottomSheet = tmp7(tmp5[22]).BottomSheet;
  let obj3 = { contentContainerStyle: obj4, children: null };
  obj4 = { padding: tmp4(tmp5[7]).space.PX_16, paddingBottom: bottom };
  const BottomSheetScrollView = tmp7(tmp5[23]).BottomSheetScrollView;
  const obj5 = {
    spacing: 16,
    onLayout(nativeEvent) {
      _undefined(nativeEvent.nativeEvent.layout.height);
    },
    children: null
  };
  const Stack = tmp7(tmp5[24]).Stack;
  const items5 = [, , , ];
  const obj6 = { variant: "body-md/semibold", children: item.filename };
  items5[0] = closure_9(tmp7(onRemove[25]).Text, obj6);
  const obj7 = { style: tmp.imageWrap, children: null };
  const obj8 = { style: items6, children: null };
  items6 = [tmp.imageContainer, { width: size.width, height: size.height }];
  const tmp7Result = tmp7(onRemove[17]);
  if (tmp7Result.isIOS()) {
    if (isVideo) {
      let tmp22Result;
      let uri = item.uri;
      let str = "file://";
      if (uri.startsWith("file://")) {
        const obj9 = { style: size1, source: obj10, muted: true, paused: true, preventsDisplaySleepDuringVideoPlayback: false };
        size1 = { width: null, height: null };
        ({ width: obj12.width, height: obj12.height } = size);
        obj10 = { uri: item.uri };
        tmp22Result = tmp22(tmp7(tmp5[26]).VideoComponent, obj9);
      }
      const items7 = [tmp22Result, ];
      let tmp22Result7 = null != memo && "" !== memo;
      if (tmp22Result7) {
        const obj11 = { label: memo };
        tmp22Result7 = tmp22(tmp7(tmp5[27]).Caption, obj11);
      }
      items7[1] = tmp22Result7;
      obj8.children = items7;
      obj7.children = id(analyticsLocation, obj8);
      items5[1] = closure_9(analyticsLocation, obj7);
      if (!(isImage && !flag)) {
        if (!tmp15) {
          let tmp23Result;
          let tmp22Result8;
          if (!tmp22Result11) {
            tmp23Result = null;
          }
          items5[2] = tmp23Result;
          if (null != onRemove) {
            const obj13 = { icon: closure_9(tmp7(onRemove[37]).TrashIcon, { size: "sm", color: "control-primary-text-default" }), text: intl6.string(tmp7(onRemove[31]).t["40jBO/"]), onPress: callback, variant: "destructive" };
            const Button2 = tmp7(tmp5[36]).Button;
            intl6 = tmp7(tmp5[31]).intl;
            tmp22Result8 = tmp22(Button2, obj13);
          } else {
            tmp22Result8 = null;
            if (null != onAdd) {
              const obj14 = { icon: closure_9(tmp7(onRemove[30]).ImageFileIcon, { size: "sm", color: "control-primary-text-default" }), text: intl5.string(tmp7(onRemove[31]).t.s7oPyG), onPress: callback1 };
              const Button = tmp7(tmp5[36]).Button;
              intl5 = tmp7(tmp5[31]).intl;
              tmp22Result8 = tmp22(Button, obj14);
            }
          }
          items5[3] = tmp22Result8;
          obj5.children = items5;
          obj3.children = id(Stack, obj5);
          obj2.children = closure_9(BottomSheetScrollView, obj3);
          return closure_9(BottomSheet, obj2);
        }
      }
      let tmp22Result9 = null;
      const TableRowGroup = tmp7(tmp5[28]).TableRowGroup;
      if (isImage && !flag) {
        const obj15 = { icon: closure_9(tmp7(onRemove[30]).ImageFileIcon, {}), onPress: onAddDescription, label: intl.string(tmp7(onRemove[31]).t["5S2AK+"]), arrow: true };
        const TableRow = tmp7(tmp5[29]).TableRow;
        intl = tmp7(tmp5[31]).intl;
        tmp22Result9 = tmp22(TableRow, obj15);
      }
      const items8 = [tmp22Result9, , , ];
      let tmp22Result10 = null;
      if (tmp15) {
        const obj16 = {
          icon: closure_9(tmp7(onRemove[33]).SpoilerIcon, {}),
          onPress: function markSpoiler() {
                  const obj = ActionSheetActionCreatorsDefault;
                  obj.hideActionSheet();
                  const obj2 = { spoiler: !spoiler };
                  _slicedToArray(obj2);
                },
          label: intl2.string(tmp7(onRemove[31]).t["gsI+xC"]),
          checked: spoiler
        };
        const TableCheckboxRow = tmp7(tmp5[32]).TableCheckboxRow;
        intl2 = tmp7(tmp5[31]).intl;
        tmp22Result10 = tmp22(TableCheckboxRow, obj16);
      }
      items8[1] = tmp22Result10;
      if (tmp22Result11) {
        const obj17 = { icon: closure_9(tmp7(onRemove[34]).ImageIcon, {}), label: intl3.string(tmp7(onRemove[31]).t.ews2pj), onPress: onSetThumbnail, checked: tmp2 };
        const TableCheckboxRow2 = tmp7(tmp5[32]).TableCheckboxRow;
        intl3 = tmp7(tmp5[31]).intl;
        tmp22Result11 = tmp22(TableCheckboxRow2, obj17);
      }
      items8[2] = tmp22Result11;
      let tmp22Result12 = null;
      if (isImage) {
        const obj18 = { icon: closure_9(tmp7(onRemove[35]).PencilSparkleIcon, {}), onPress: callback2, label: intl4.string(tmp7(onRemove[31]).t.b0y3DL), arrow: true };
        const TableRow2 = tmp7(tmp5[29]).TableRow;
        intl4 = tmp7(tmp5[31]).intl;
        tmp22Result12 = tmp22(TableRow2, obj18);
      }
      const obj19 = { hasIcons: true, children: items8 };
      items8[3] = tmp22Result12;
      tmp23Result = tmp23(TableRowGroup, obj19);
    }
  }
  const obj20 = { style: { width: size.width, height: size.height }, source: { uri: item.uri } };
  tmp22Result = tmp22(spoiler, obj20);
};
