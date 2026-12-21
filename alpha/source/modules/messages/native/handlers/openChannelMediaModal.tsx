// Module ID: 12267
// Function ID: 12268
// Name: openChannelMediaModal
// Dependencies: [8379, 6235, 5241, 1071, 9188, 12268, 12269, 12313, 8988, 8987, 11, 12314, 2]
// Exports: openChannelMediaModal

// Module 12267 (openChannelMediaModal)
import useMediaViewerSources from "useMediaViewerSources" /* 8988 */;
import SearchActionCreatorsDefault from "SearchActionCreators" /* 12313 */;
import SearchTabsFetchManagerDefault from "SearchTabsFetchManager" /* 12314 */;
import SearchMessageStore from "SearchMessageStore" /* 8379 */;
import MessageStore_mod from "MessageStore" /* 6235 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import Constants from "Constants" /* 1071 */;
import SearchConstants from "SearchConstants" /* 9188 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_10, dependencyMap;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let MessageStore = MessageStore_mod;
({ SearchModes: metroRequire, SearchTypes: metroImportDefault } = Constants);
({ MAX_SEARCH_RESULTS_LIMIT: metroImportAll, SearchTabs: c9 } = SearchConstants);
let c10 = 0;
let result = size.fileFinishedImporting("modules/messages/native/handlers/openChannelMediaModal.tsx");

export function openChannelMediaModal(initialIndex, message, messageChannel) {
  let closure_4;
  let items;
  let items1;
  let loadNewer;
  _require = initialIndex;
  dependencyMap = messageChannel;
  function loadPage(fetcherId, NEWEST, arg2, arg3) {
    let closure_1;
    let items;
    let obj3;
    let obj4;
    let tmp13;
    let closure_0 = fetcherId;
    message = arg3;
    let obj = channelDetailsSearchContext;
    let cursor = channelDetailsSearchContext.getCursor(fetcherId);
    if (cursor == null) {
      cursor = null;
    }
    const tmp2 = obj.getIsInitialFetchComplete(fetcherId) && null == cursor;
    const tmp3 = obj.getIsFetching(fetcherId) || tmp2;
    if (!tmp3) {
      let tmp5 = message;
      const obj2 = {
        searchContext: channelDetailsSearchContext,
        searchTabs: items,
        searchQueryString: "",
        searchQueryOverrides: obj3,
        fetcherId,
        getId() {
            return fetcherId;
          },
        getLimit() {
            return id3;
          },
        pagination: obj4,
        trackExactTotalHits: false,
        searchMode: NEWEST,
        onFetchSuccess() {
            const MediaViewerSourcesStore = useMediaViewerSources.MediaViewerSourcesStore;
            if (MediaViewerSourcesStore.getField("sources") === items2) {
              let messages = SearchMessageStore.getMessages(fetcherId);
              const tmp5 = closure_1;
              if (messages == null) {
                messages = [];
              }
              tmp5(messages);
            } else {
              const obj = SearchActionCreatorsDefault;
              obj.clearSearchMessages(fetcherId);
            }
          }
      };
      items = [items2.MEDIA];
      const fetchTabMessages = message(messageChannel[7]).fetchTabMessages;
      obj3 = { channel_id: tmp13 };
      const tmp7 = message(messageChannel[7]);
      const merged = Object.assign(arg2);
      tmp13 = undefined;
      if (channelDetailsSearchContext.type !== id2.CHANNEL) {
        const items1 = [messageChannel.id];
        tmp13 = items1;
      }
      obj4 = { cursor };
      const tabMessages = fetchTabMessages(obj2);
    }
  }
  let tmp = _require;
  let tmp2 = dependencyMap;
  let tmp3 = require("useSearchContext");
  const getChannelDetailsSearchContext = tmp3.getChannelDetailsSearchContext;
  let id = messageChannel.id;
  const guildId = messageChannel.getGuildId();
  const channelDetailsSearchContext = getChannelDetailsSearchContext(id, guildId, messageChannel.isThread());
  const tmp6 = +closure_10;
  closure_10 = tmp6 + 1;
  MessageStore = "" + `channel-media-modal-${tmp6}` + "-older";
  const blockedOrIgnoredForMessage = "" + `channel-media-modal-${tmp6}` + "-newer";
  let messages = MessageStore.getMessages(messageChannel.id);
  const toArrayResult = messages.toArray();
  let found = toArrayResult.filter((item) => !blockedOrIgnoredForMessage.isBlockedOrIgnoredForMessage(item));
  let reversed = found.reverse();
  const findIndexResult = reversed.findIndex((id) => id.id === message.id);
  let hasMoreAfter = -1 === findIndexResult;
  if (hasMoreAfter) {
    items = [];
  } else {
    let substr = reversed.slice(0, findIndexResult);
    let getMediaViewerSources = tmp(12269).getMediaViewerSources;
    tmp(12269);
    const tmpResult5 = tmp(12269);
    items = getMediaViewerSources(tmpResult5.getMedia(channelDetailsSearchContext, substr));
  }
  if (hasMoreAfter) {
    items1 = [];
  } else {
    const substr1 = reversed.slice(findIndexResult + 1);
    const getMediaViewerSources2 = tmp(12269).getMediaViewerSources;
    tmp(12269);
    const tmpResult7 = tmp(12269);
    items1 = getMediaViewerSources2(tmpResult7.getMedia(channelDetailsSearchContext, substr1));
  }
  const items2 = [...items1];
  if (hasMoreAfter) {
    let id2 = message.id;
  } else {
    id2 = reversed[0].id;
  }
  if (hasMoreAfter) {
    let id3 = message.id;
  } else {
    id3 = reversed[reversed.length - 1].id;
  }
  let num4 = initialIndex.initialIndex;
  let length = items.length;
  if (num4 == null) {
    num4 = 0;
  }
  const sum = length + num4;
  if (!hasMoreAfter) {
    hasMoreAfter = messages.hasMoreAfter;
  }
  closure_10 = [];
  let c11 = 0;
  let obj = {
    disableDownload: false,
    initialSources: items2,
    initialIndex: sum,
    onStartReached: loadNewer,
    onEndReached: function loadOlder() {
      let obj = { max_id: id3 };
      loadPage(closure_4, metroRequire.NEWEST, obj, (arr) => {
        items = [];
        const found = arr.filter((id) => {
          id = id.id;
          const obj = message(messageChannel[10]);
          return obj.compare(id, closure_1_8) < 0;
        });
        const arraySpreadResult = HermesBuiltin.arraySpread(items, items2, HermesBuiltin.arraySpread(items, closure_1_10, 0));
        const getMediaViewerSources = initialIndex(messageChannel[6]).getMediaViewerSources;
        initialIndex(messageChannel[6]);
        let obj = initialIndex(messageChannel[6]);
        HermesBuiltin.arraySpread(items, getMediaViewerSources(obj.getMedia(channelDetailsSearchContext, found)), arraySpreadResult);
        const obj2 = initialIndex(messageChannel[8]);
        const result = obj2.updateMediaViewerSources(items);
      });
    },
    thumbnailsPerMessage: true,
    onClose() {
      const items = [closure_4, blockedOrIgnoredForMessage];
      for (const item10007 of items) {
        let obj = SearchTabsFetchManagerDefault;
        let cleanUpResult = obj.cleanUp(item10007);
        let obj2 = SearchActionCreatorsDefault;
        let clearSearchMessagesResult = obj2.clearSearchMessages(item10007);
        continue;
      }
      const onClose = initialIndex.onClose;
      if (onClose != null) {
        onClose();
      }
    }
  };
  const openMediaModal = tmp(8987).openMediaModal;
  tmp(8987);
  let merged = Object.assign(initialIndex);
  loadNewer = undefined;
  if (hasMoreAfter) {
    loadNewer = function loadNewer() {
      let closure_9;
      let obj = { min_id: id2 };
      loadPage(blockedOrIgnoredForMessage, metroRequire.OLDEST, obj, (arr) => {
        const substr = arr.slice(length);
        const found = substr.filter((id) => {
          id = id.id;
          const obj = message(messageChannel[10]);
          return obj.compare(id, closure_1_7) > 0;
        });
        length = arr.length;
        const reversed = found.reverse();
        const getMediaViewerSources = initialIndex(messageChannel[6]).getMediaViewerSources;
        initialIndex(messageChannel[6]);
        const obj2 = initialIndex(messageChannel[6]);
        const mediaViewerSources = getMediaViewerSources(obj2.getMedia(channelDetailsSearchContext, reversed));
        items = [...items];
        const obj3 = initialIndex(messageChannel[8]);
        const result = obj3.prependMediaViewerSources(mediaViewerSources);
        const MediaViewerSourcesStore = initialIndex(messageChannel[8]).MediaViewerSourcesStore;
        const field = MediaViewerSourcesStore.getField("sources");
      });
    };
  }
  return openMediaModal(obj);
}
