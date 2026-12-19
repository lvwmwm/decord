// Module ID: 8992
// Function ID: 8993
// Name: useMediaItemHasSpoiler
// Dependencies: [19, 5151, 8988, 8993, 563, 8999, 2]
// Exports: useMediaItemHasSpoiler

// Module 8992 (useMediaItemHasSpoiler)
import MediaSourceUtil from "MediaSourceUtil" /* 8993 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, userRevealedIndexes;

const result = size.fileFinishedImporting("modules/media_viewer/native/useMediaItemHasSpoiler.tsx");

export function useMediaItemHasSpoiler(index) {
  let memo;
  let state;
  _require = index;
  const tmp = _require;
  const tmp2 = state;
  const MediaViewerSourcesStore = require("useMediaViewerSources").MediaViewerSourcesStore;
  state = MediaViewerSourcesStore.useState((arg0) => arg0.sources[index - arg0.firstIndex]);
  const MediaViewerSourcesStore2 = require("useMediaViewerSources").MediaViewerSourcesStore;
  const state1 = MediaViewerSourcesStore2.useState((userRevealedIndexes) => {
    userRevealedIndexes = userRevealedIndexes.userRevealedIndexes;
    return userRevealedIndexes.has(index);
  });
  const items = [state];
  memo = memo.useMemo(() => {
    let flattenSourceResult;
    if (null != state) {
      const obj = MediaSourceUtil;
      flattenSourceResult = obj.flattenSource(tmp);
    }
    return flattenSourceResult;
  }, items);
  let spoiler;
  if (memo != null) {
    spoiler = memo.spoiler;
  }
  let tmp7 = true === spoiler;
  let closure_3 = tmp7;
  const items1 = [closure_3];
  const tmpResult = tmp(tmp2[4]);
  const stateFromStores = tmpResult.useStateFromStores(items1, () => {
    let channel = null;
    if (closure_3) {
      let channelId;
      if (memo != null) {
        channelId = tmp2.channelId;
      }
      channel = null;
      if (null != channelId) {
        channel = ChannelStore.getChannel(tmp2.channelId);
      }
    }
    return channel;
  });
  tmp(tmp2[5]);
  let tmp11 = !state1;
  if (tmp11) {
    let obscure;
    if (memo != null) {
      obscure = memo.obscure;
    }
    let tmp13 = true === obscure;
    if (!tmp13) {
      if (tmp7) {
        tmp7 = tmp10;
      }
      tmp13 = tmp7;
    }
    tmp11 = tmp13;
  }
  return tmp11;
}
