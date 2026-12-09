// Module ID: 19297
// Function ID: 19298
// Name: shouldExcludeSafeAreaForModalKey
// Dependencies: [1071, 12693, 10172, 8752, 8508, 2]
// Exports: shouldExcludeSafeAreaForModalKey

// Module 19297 (shouldExcludeSafeAreaForModalKey)
import Constants2 from "Constants" /* 1071 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 8508 */;
import SharePreparingModalConstants from "SharePreparingModalConstants" /* 8752 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12693 */;
import Constants from "Constants" /* 10172 */;
import size from "module_2" /* 2 */;

let OAUTH2_AUTHORIZE_MODAL_KEY;
let OAUTH2_ERROR_RESULT_MODAL_KEY;
let OAUTH2_SUCCESS_RESULT_MODAL_KEY;
const MEDIA_MODAL_KEY = Constants2.MEDIA_MODAL_KEY;
const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
({ OAUTH2_AUTHORIZE_MODAL_KEY, OAUTH2_ERROR_RESULT_MODAL_KEY, OAUTH2_SUCCESS_RESULT_MODAL_KEY } = Constants);
const items = [CHECKPOINT_MODAL_KEY, MEDIA_MODAL_KEY, OAUTH2_AUTHORIZE_MODAL_KEY, OAUTH2_SUCCESS_RESULT_MODAL_KEY, OAUTH2_ERROR_RESULT_MODAL_KEY, SharePreparingModalConstants.SHARE_PREPARING_MODAL_KEY];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/safe_area/shouldExcludeSafeAreaForModalKey.native.tsx");

export function shouldExcludeSafeAreaForModalKey(key) {
  let tmp = null != key;
  if (tmp) {
    const obj = PrivateChannelCallUtils;
    const hasItem = obj.isVoiceChannelModalKey(key) || set.has(key);
    tmp = hasItem;
  }
  return tmp;
}
