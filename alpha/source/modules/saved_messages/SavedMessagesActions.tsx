// Module ID: 11594
// Function ID: 11595
// Name: SavedMessagesActions
// Dependencies: [5, 11591, 1071, 1287, 11587, 572, 2]
// Exports: deleteSavedMessage, fetchAndUpdateSavedMessages, fetchBookmarks, upsertSavedMessage

// Module 11594 (SavedMessagesActions)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import SavedMessagesStore from "SavedMessagesStore" /* 11591 */;
import size from "module_2" /* 2 */;

let c3, c4, c6, c7, c8, results;

let obj = function _upsertSavedMessage() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let obj9;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            closure_0 = undefined;
            const HTTP = HTTPUtils.HTTP;
            const request = { url: Endpoints.PUT_SAVED_MESSAGE(closure_0.channelId, closure_0.messageId), body: obj4, rejectWithError: obj9.rejectWithMigratedError() };
            const put = HTTP.put;
            obj4 = { due_at: null, source: null };
            ({ dueAt: obj8.due_at, source: obj8.source } = closure_0);
            obj9 = HTTPUtils;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: put(request), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_0 = value;
          c4 = 3;
          const obj7 = { value: obj.savedMessageCreateObjectToClient(closure_0.body), done: true };
          obj = closure_130_0(closure_130_2[4]);
          return obj7;
        }
      } catch (tmp10) {
        c4 = 3;
        throw tmp10;
      }
    }
  });
  return obj(...arguments);
};
obj = function _deleteSavedMessage() {
  obj = _asyncToGenerator(async (arg0) => {
    let c1;
    let c2;
    let obj6;
    let closure_0 = arg0;
    const HTTP = HTTPUtils.HTTP;
    const obj4 = { url: Endpoints.DELETE_SAVED_MESSAGE(closure_0.channelId, closure_0.messageId), rejectWithError: obj6.rejectWithMigratedError() };
    const del = HTTP.del;
    obj6 = HTTPUtils;
    await del(obj4);
    return true;
  });
  return obj(...arguments);
};
obj = function _fetchSavedMessages() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj13;
    let obj15;
    let obj6;
    let reminders;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c2;
      try {
        let body;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            body = undefined;
            c2 = 1;
            const HTTP = HTTPUtils.HTTP;
            const request = { url: constants.GET_SAVED_MESSAGES, query: { bookmark_ids: true }, rejectWithError: obj15.rejectWithMigratedError() };
            const get = HTTP.get;
            obj15 = HTTPUtils;
            c3 = 4;
            c4 = 1;
            const obj4 = { value: get(request), done: false };
            return obj4;
          }
        } else if (1 === c3) {
          c2 = 0;
          const obj5 = { type: "SAVED_MESSAGES_UPDATE", reminders: [], bookmarkIds: [], messages: [] };
          c3 = 2;
          c4 = 1;
          const obj7 = { value: obj6.dispatch(obj5), done: false };
          obj6 = closure_129_1(closure_129_2[5]);
          return obj7;
        } else if (2 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            c4 = 3;
            const obj9 = { value: undefined, done: true };
            return obj9;
          }
        } else if (3 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj11 = { value, done: true };
          return obj11;
        } else {
          body = value;
          c2 = 0;
          body = body.body;
          const obj12 = { type: "SAVED_MESSAGES_UPDATE", reminders: reminders.map(closure_129_0(closure_129_2[4]).savedMessageCreateObjectToClient), bookmarkIds: body.bookmark_ids, messages: obj13.getSavedMessagesRawMessages(body.reminders) };
          reminders = body.reminders;
          const dispatch = closure_129_1(closure_129_2[5]).dispatch;
          const tmp18 = closure_129_1(closure_129_2[5]);
          obj13 = closure_129_0(closure_129_2[4]);
          c3 = 3;
          c4 = 1;
          obj = { value: dispatch(obj12), done: false };
          return obj;
        }
      } catch (tmp8) {
        if (0 === c2) {
          c4 = 3;
          throw tmp8;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchBookmarks() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_4;
    let obj10;
    let obj12;
    let results1;
    let sum;
    function shouldFetchBookmarks(flag) {
      obj = bookmarksFetchState;
      bookmarksFetchState = bookmarksFetchState.getBookmarksFetchState();
      if (closure_1_0(before[4]).BookmarksFetchState.FAILED === bookmarksFetchState) {
        return true;
      } else {
        if (closure_1_0(before[4]).BookmarksFetchState.LOADING !== bookmarksFetchState) {
          if (closure_1_0(before[4]).BookmarksFetchState.LOADED_FINISHED !== bookmarksFetchState) {
            if (closure_1_0(before[4]).BookmarksFetchState.LOADED_HAS_MORE === bookmarksFetchState) {
              const tmp4 = flag || !obj.hasFetchedBookmarks();
              return tmp4;
            }
          }
        }
        return false;
      }
    }
    let closure_0 = arg0;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let flag;
        let nextBefore;
        let bookmarksCursor2;
        let requestId;
        let body;
        c7 = 2;
        let tmp4 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let bookmarksFetchState = tmp;
            let closure_3 = tmp4;
            flag = undefined;
            let obj5 = closure_0;
            if (closure_0 === undefined) {
              obj5 = {};
            }
            flag = obj5.loadMore ?? false;
            nextBefore = undefined;
            bookmarksCursor2 = undefined;
            requestId = undefined;
            body = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            c6 = 2;
            c7 = 1;
            const obj8 = { value, done: false };
            return obj8;
          }
        } else {
          if (2 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else if (shouldFetchBookmarks(flag)) {
              bookmarksCursor2 = bookmarksCursor.getBookmarksCursor();
              sum = sum + 1;
              requestId = sum;
              const obj11 = { type: "BOOKMARKS_FETCH", requestId };
              const obj6 = closure_132_1(closure_132_2[5]);
              obj6.dispatch(obj11);
              c5 = 1;
              const HTTP = closure_132_0(closure_132_2[3]).HTTP;
              const request = { url: constants.GET_BOOKMARKS, query: obj12, retries: 2, rejectWithError: obj10.rejectWithMigratedError() };
              let before = bookmarksCursor2;
              const get = HTTP.get;
              if (bookmarksCursor2 == null) {
                before = undefined;
              }
              obj12 = { before, limit: 25 };
              obj10 = closure_132_0(closure_132_2[3]);
              c6 = 4;
              c7 = 1;
              const obj13 = { value: get(request), done: false };
              return obj13;
            }
          } else if (3 === tmp4) {
            c5 = 0;
            const obj14 = { type: "BOOKMARKS_FETCH_FAILURE", requestId };
            const obj3 = closure_132_1(closure_132_2[5]);
            obj3.dispatch(obj14);
            c7 = 3;
            const obj15 = { value: undefined, done: true };
            return obj15;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj16 = { value, done: true };
            return obj16;
          } else {
            nextBefore = value;
            c5 = 0;
            body = nextBefore.body;
            const obj17 = { type: "BOOKMARKS_FETCH_SUCCESS", requestId, nextBefore, bookmarks: results1.map(closure_132_0(closure_132_2[4]).savedMessageCreateObjectToClient), hasMore: body.has_more, messages: obj.getSavedMessagesRawMessages(body.results) };
            results = body.results;
            const dispatch = closure_132_1(closure_132_2[5]).dispatch;
            const tmp56 = closure_132_1(closure_132_2[5]);
            const atResult = results.at(-1);
            let saved_at;
            if (atResult != null) {
              saved_at = atResult.save_data.saved_at;
            }
            nextBefore = saved_at;
            if (saved_at == null) {
              nextBefore = bookmarksCursor2;
            }
            results1 = body.results;
            obj = closure_132_0(closure_132_2[4]);
            dispatch(obj17);
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp45) {
        if (0 === c5) {
          c7 = 3;
          throw tmp45;
        } else {
          c6 = 3;
        }
      }
    }
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
let closure_8 = null;
let c9 = 0;
const result = size.fileFinishedImporting("modules/saved_messages/SavedMessagesActions.tsx");

export function upsertSavedMessage() {
  return obj(...arguments);
}
export function deleteSavedMessage() {
  return obj(...arguments);
}
export function fetchAndUpdateSavedMessages() {
  let resolved;
  function fetchSavedMessages() {
    return obj(...arguments);
  }
  if (SavedMessagesStore.getIsStale()) {
    if (closure_8 == null) {
      const promise = fetchSavedMessages();
      closure_8 = promise.finally(() => {
        c8 = null;
      });
    }
    resolved = closure_8;
  } else {
    resolved = Promise.resolve();
  }
  return resolved;
}
export function fetchBookmarks() {
  return obj(...arguments);
}
