// Module ID: 7773
// Function ID: 7774
// Name: postConnectionCallback
// Dependencies: [1071, 1289, 2]
// Exports: postConnectionCallback

// Module 7773 (postConnectionCallback)
import HTTPUtils from "HTTPUtils" /* 1289 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
({ Endpoints: c2, FRIEND_SYNC_PLATFORM_TYPES: c3 } = Constants);
const result = size.fileFinishedImporting("modules/connections/postConnectionCallback.tsx");

export function postConnectionCallback(provider, friend_sync) {
  let obj;
  let tmpResult;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  const HTTP = HTTPUtils.HTTP;
  const request = { url: React2.CONNECTIONS_CALLBACK(provider), body: obj, oldFormErrors: true, rejectWithError: tmpResult.rejectWithMigratedError() };
  const post = HTTP.post;
  obj = { insecure: flag, friend_sync };
  const merged = Object.assign(friend_sync);
  friend_sync = friend_sync.friend_sync;
  if (friend_sync == null) {
    friend_sync = set.has(provider);
  }
  tmpResult = HTTPUtils;
  return post(request);
}
