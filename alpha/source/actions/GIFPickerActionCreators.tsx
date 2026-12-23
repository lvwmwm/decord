// Module ID: 11635
// Function ID: 11636
// Name: GIFPickerActionCreators
// Dependencies: [2199, 11634, 1071, 1081, 5785, 11544, 11636, 11637, 1289, 572, 12, 1273, 1384, 9274, 5231, 1235, 11638, 5832, 1114, 1259, 2]
// Exports: addFavoriteGIF, fetchSuggestions, fetchTrending, fetchTrendingGIFs, fetchTrendingSearchTerms, gifUrlKey, initializeSearch, removeFavoriteGIF, resetSearch, search, trackSearchOpened, trackSearchStart, trackSelectGIF

// Module 11635 (GIFPickerActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl3 from "intl" /* 1114 */;
import frecency_user_settings from "frecency_user_settings" /* 1235 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import v1 from "v1" /* 1273 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5785 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5832 */;
import AttachmentUrlUtilsAll from "AttachmentUrlUtils" /* 9274 */;
import ExpressionPickerSession from "ExpressionPickerSession" /* 11544 */;
import GIFPickerUtils from "GIFPickerUtils" /* 11637 */;
import FavoriteGIFCategoryUtils from "FavoriteGIFCategoryUtils" /* 11638 */;
import LocaleStore_mod from "LocaleStore" /* 2199 */;
import GIFPickerViewStore from "GIFPickerViewStore" /* 11634 */;
import Constants from "Constants" /* 1071 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, body, dependencyMap, importDefault;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp;
let tmp3;
let unpackModuleId;
const HTTPUtils = tmp(1289);
const GifProvider = tmp3(11636);
function trackSearchResultViewed(totalResults, type) {
  let _location;
  let obj4;
  let obj6;
  let startTime;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ startTime, location: _location } = obj);
  const merged = Object.assign(obj, Object.assign({ startTime: 0, location: 0 }));
  const obj2 = { offset: 0, limit: null, totalResults: totalResults.length };
  const calculateAnalyticsMetadata = GIFPickerUtils.calculateAnalyticsMetadata;
  const obj3 = { results: totalResults.length };
  GIFPickerUtils;
  const analyticsID = GIFPickerViewStore.getAnalyticsID();
  const merged1 = Object.assign(obj2);
  const merged2 = Object.assign(merged);
  const result = calculateAnalyticsMetadata(analyticsID, type, obj3);
  if (null == startTime) {
    obj4 = {};
  } else {
    obj4 = { load_duration_ms: Date.now() - startTime };
    const _Date = Date;
  }
  const obj5 = { gif_provider: GifProvider.GIF_PROVIDER };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_RESULT_VIEWED = metroRequire.SEARCH_RESULT_VIEWED;
  AppAnalyticsUtilsDefault;
  const tmp2Result = ExpressionPickerSession;
  const merged3 = Object.assign(tmp2Result.getSearchSessionPayload());
  const merged4 = Object.assign(result);
  const merged5 = Object.assign(obj4);
  if (null == _location) {
    obj6 = {};
  } else {
    obj6 = { location: _location };
  }
  const merged6 = Object.assign(obj6);
  trackWithMetadata(SEARCH_RESULT_VIEWED, obj5);
}
function doSearchRequest(q, arg1, limit, location) {
  let _location;
  let closure_1;
  let obj;
  let obj6;
  let query;
  let startTime;
  _require = q;
  importDefault = arg1;
  dependencyMap = location;
  LocaleStore = Date.now();
  if (null != arg1) {
    let obj2 = {};
    obj2[arg1] = 1;
    obj = obj2;
  } else {
    obj = {};
  }
  let obj3 = { search_type: constants3.GIF, load_id: GIFPickerViewStore.getAnalyticsID(), num_modifiers: Object.keys(obj).length, modifiers: obj, gif_provider: require("GifProvider").GIF_PROVIDER };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_STARTED = constants.SEARCH_STARTED;
  AppAnalyticsUtilsDefault;
  const obj4 = require("ExpressionPickerSession");
  const merged = Object.assign(obj4.getSearchSessionPayload());
  if (null == location) {
    obj6 = {};
  } else {
    obj6 = { location };
  }
  const merged1 = Object.assign(obj6);
  trackWithMetadata(SEARCH_STARTED, obj3);
  const HTTP = tmp3(1289).HTTP;
  const request = { url: constants2.GIFS_SEARCH, query: { q, media_format: obj5.getSelectedFormat(), locale: LocaleStore.locale, limit }, oldFormErrors: true, rejectWithError: true };
  ({ q, media_format: GIFPickerViewStore.getSelectedFormat(), locale: LocaleStore.locale, limit });
  const value = HTTP.get(request);
  value.then((body) => {
    body = body.body;
    const obj = { startTime, limit, location: _location };
    trackSearchResultViewed(body, closure_1, obj);
    const obj2 = DispatcherDefault;
    const obj3 = { type: "GIF_PICKER_QUERY_SUCCESS", query, items: body };
    obj2.dispatch(obj3);
  }, () => {
    const obj = DispatcherDefault;
    const obj2 = { type: "GIF_PICKER_QUERY_FAILURE", query };
    return obj.dispatch(obj2);
  });
}
function addFavoriteGIFToSettings(gifs, src, arg2) {
  let categoryIds;
  let intl;
  let intl2;
  const max = module_12.max;
  module_12;
  const values = Object.values(gifs.gifs);
  let num = max(values.map((order) => order.order));
  if (num == null) {
    num = 0;
  }
  const obj = /\.(mp4|webm)(\?|$)/i;
  if (obj.test(src.src)) {
    if (null != src.gifSrc) {
      if ("" !== src.gifSrc) {
        let format;
        const tmpResult = URLUtilsDefault;
        const toURLSafeResult = tmpResult.toURLSafe(src.src);
        let tmp9 = null != toURLSafeResult;
        if (tmp9) {
          const obj6 = AttachmentUrlUtilsAll;
          let result = obj6.isExternalProxiedAttachmentUrl(toURLSafeResult);
          const tmp10 = importAll;
          if (!result) {
            const tmp10Result = tmp10(9274);
            result = tmp10Result.isAttachmentPathUrl(toURLSafeResult);
          }
          tmp9 = result;
        }
        let obj8 = src;
        if (tmp9) {
          obj8 = src;
          if (re16.test(src)) {
            const tmpResult7 = URLUtilsDefault;
            const str2 = tmpResult7.toURLSafe(src);
            let tmp13 = src;
            if (null != str2) {
              const str10 = str2.pathname;
              const formatted = str10.toLowerCase();
              const endsWithResult = formatted.endsWith(".webp");
              let endsWithResult1 = formatted.endsWith(".avif");
              const endsWithResult2 = formatted.endsWith(".gif");
              if (!endsWithResult) {
                tmp13 = src;
              }
              if (!endsWithResult1) {
                endsWithResult1 = endsWithResult2;
              }
              if (endsWithResult1) {
                const searchParams = str2.searchParams;
                const result1 = searchParams.set("format", "webp");
              }
              const searchParams2 = str2.searchParams;
              const result2 = searchParams2.set("animated", "true");
              src = str2.toString();
            }
            obj8 = tmp13;
          }
        }
        let combined = obj8;
        if (obj8.startsWith("//")) {
          const _HermesInternal = HermesInternal;
          combined = "https:" + obj8;
        }
        if (re16.test(combined)) {
          format = frecency_user_settings.GIFType.IMAGE;
        } else {
          format = src.format;
        }
        let url = src.url;
        const tmpResult8 = URLUtilsDefault;
        const toURLSafeResult1 = tmpResult8.toURLSafe(url);
        let tmp23 = url;
        if (null != toURLSafeResult1) {
          const obj11 = AttachmentUrlUtilsAll;
          const tmp24 = importAll;
          if (obj11.isAttachmentPathUrl(toURLSafeResult1)) {
            const tmp24Result = tmp24(9274);
            const str9 = tmp24Result.removeSignedUrlParameters(toURLSafeResult1);
            url = str9.toString();
          }
          tmp23 = url;
        }
        gifs = gifs.gifs;
        const obj2 = { src: combined, format, order: num + 1, categoryIds };
        const merged = Object.assign(src);
        categoryIds = undefined;
        if (gifs.gifs[tmp23] != null) {
          categoryIds = tmp28.categoryIds;
        }
        if (categoryIds == null) {
          categoryIds = [];
        }
        gifs[tmp23] = obj2;
        if (null != arg2) {
          const obj14 = FavoriteGIFCategoryUtils;
          const result3 = obj14.setFavoriteGIFInCategory(gifs, tmp23, arg2, true);
        }
        const FavoriteGIFs = frecency_user_settings.FavoriteGIFs;
        if (FavoriteGIFs.toBinary(gifs).length > authStore) {
          const obj4 = { title: intl.string(intl3.t["+XYXtZ"]), body: intl2.string(intl3.t.YSDH9n) };
          const show = AlertActionCreatorsDefault.show;
          AlertActionCreatorsDefault;
          intl = tmp36(1114).intl;
          intl2 = tmp36(1114).intl;
          show(obj4);
          return false;
        } else {
          const tmpResult10 = module_12;
          const sizeResult = tmpResult10.size(gifs.gifs);
          if (sizeResult > 2) {
            gifs.hideTooltip = true;
          }
          const obj5 = { total_num_favorited: sizeResult };
          const tmpResult11 = AnalyticsUtilsDefault;
          tmpResult11.track(metroRequire.GIF_FAVORITED, obj5);
          return true;
        }
      }
      src = src.gifSrc;
    }
  }
  const tmpResult12 = URLUtilsDefault;
  const toURLSafeResult2 = tmpResult12.toURLSafe(src.src);
  let tmp5 = null != toURLSafeResult2;
  if (tmp5) {
    const obj3 = AttachmentUrlUtilsAll;
    let result4 = obj3.isExternalProxiedAttachmentUrl(toURLSafeResult2);
    const tmp6 = importAll;
    if (!result4) {
      const tmp6Result = tmp6(9274);
      result4 = tmp6Result.isAttachmentPathUrl(toURLSafeResult2);
    }
    tmp5 = result4;
  }
  src = src.src;
}
let LocaleStore = LocaleStore_mod;
({ AnalyticEvents: metroRequire, Endpoints: metroImportDefault, SearchTypes: metroImportAll, GIFPickerResultTypes: c9 } = Constants);
({ MAX_FAVORITE_GIFS_SIZE: c10, UserSettingsDelay: unpackModuleId } = UserSettingsConstants);
const re12 = /-/g;
let closure_15 = module_12.debounce(doSearchRequest, 250);
const re16 = /\.(webp|avif|gif)(\?|$)/i;
let result = size.fileFinishedImporting("actions/GIFPickerActionCreators.tsx");

export function trackSearchStart(arg0, location) {
  let obj;
  let obj5;
  if (null != arg0) {
    const obj2 = {};
    obj2[arg0] = 1;
    obj = obj2;
  } else {
    obj = {};
  }
  const obj3 = { search_type: metroImportAll.GIF, load_id: GIFPickerViewStore.getAnalyticsID(), num_modifiers: Object.keys(obj).length, modifiers: obj, gif_provider: GifProvider.GIF_PROVIDER };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_STARTED = metroRequire.SEARCH_STARTED;
  AppAnalyticsUtilsDefault;
  const obj4 = ExpressionPickerSession;
  const merged = Object.assign(obj4.getSearchSessionPayload());
  if (null == location) {
    obj5 = {};
  } else {
    obj5 = { location };
  }
  const merged1 = Object.assign(obj5);
  trackWithMetadata(SEARCH_STARTED, obj3);
}
export { trackSearchResultViewed };
export function search(query, arg1, arg2, limit, location) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  if ("" === query) {
    const obj3 = DispatcherDefault;
    obj3.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
  } else {
    const obj2 = { type: "GIF_PICKER_QUERY", query };
    const obj = DispatcherDefault;
    obj.dispatch(obj2);
    if (flag) {
      doSearchRequest(query, arg1, limit, location);
    } else {
      closure_15(query, arg1, limit, location);
    }
  }
}
export function fetchSuggestions(resultQuery) {
  let obj;
  let query;
  _require = resultQuery;
  const tmp = "" !== resultQuery && null != resultQuery;
  if (tmp) {
    const HTTP = require("HTTPUtils").HTTP;
    const request = { url: constants2.GIFS_SUGGEST, query: obj, oldFormErrors: true, rejectWithError: true };
    obj = { q: resultQuery, limit: 5, locale: LocaleStore.locale };
    const value = HTTP.get(request);
    value.then((body) => {
      body = body.body;
      const obj = DispatcherDefault;
      const obj2 = { type: "GIF_PICKER_SUGGESTIONS_SUCCESS", query, items: body };
      obj.dispatch(obj2);
    });
  }
}
export function resetSearch() {
  const obj = DispatcherDefault;
  obj.dispatch({ type: "GIF_PICKER_QUERY", query: "" });
}
export function trackSelectGIF(arg0) {
  let _location;
  let gifId;
  let index;
  let limit;
  let obj5;
  let obj6;
  let offset;
  let query;
  let totalResults;
  let type;
  ({ query, gifId, location: _location } = arg0);
  ({ type, index, offset, limit, results, totalResults } = arg0);
  const obj = ExpressionPickerSession;
  const result = obj.recordExpressionPickerSelection();
  const obj2 = GIFPickerUtils;
  const result1 = obj2.calculateAnalyticsMetadata(GIFPickerViewStore.getAnalyticsID(), type, { offset, limit, results, totalResults });
  const obj3 = { index_num: index, source_object: "GIF Picker", query };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_RESULT_SELECTED = metroRequire.SEARCH_RESULT_SELECTED;
  AppAnalyticsUtilsDefault;
  const obj4 = ExpressionPickerSession;
  const merged = Object.assign(obj4.getSearchResultSelectedPayload());
  const merged1 = Object.assign(result1);
  if (null == _location) {
    obj5 = {};
  } else {
    obj5 = { location: _location };
  }
  const merged2 = Object.assign(obj5);
  trackWithMetadata(SEARCH_RESULT_SELECTED, obj3);
  if (null != gifId) {
    const HTTP = HTTPUtils.HTTP;
    const request = { url: metroImportDefault.GIFS_SELECT, body: obj6, oldFormErrors: true, rejectWithError: true };
    obj6 = { id: gifId, q: query };
    HTTP.post(request);
  }
}
export function trackSearchOpened() {
  let analyticsID = arg0;
  if (arg0 === undefined) {
    analyticsID = GIFPickerViewStore.getAnalyticsID();
  }
  const obj = { search_type: metroImportAll.GIF, load_id: analyticsID };
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  const SEARCH_OPENED = metroRequire.SEARCH_OPENED;
  AppAnalyticsUtilsDefault;
  const obj2 = ExpressionPickerSession;
  const merged = Object.assign(obj2.getSearchSessionPayload());
  trackWithMetadata(SEARCH_OPENED, obj);
}
export function initializeSearch() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.trackOpened;
  if (flag === undefined) {
    flag = true;
  }
  const obj2 = v1;
  const str = obj2.v4();
  const replaced = str.replace(re12, "");
  if (flag) {
    let analyticsID = replaced;
    if (replaced === undefined) {
      analyticsID = GIFPickerViewStore.getAnalyticsID();
    }
    const obj3 = { search_type: metroImportAll.GIF, load_id: analyticsID };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SEARCH_OPENED = metroRequire.SEARCH_OPENED;
    AppAnalyticsUtilsDefault;
    const tmpResult = ExpressionPickerSession;
    const merged = Object.assign(tmpResult.getSearchSessionPayload());
    trackWithMetadata(SEARCH_OPENED, obj3);
  }
  const obj5 = DispatcherDefault;
  obj5.dispatch({ type: "GIF_PICKER_INITIALIZE", analyticsID: replaced });
}
export function fetchTrending() {
  let obj;
  const HTTP = HTTPUtils.HTTP;
  const request = { url: metroImportDefault.GIFS_TRENDING, query: obj, oldFormErrors: true, rejectWithError: true };
  obj = { locale: LocaleStore.locale, media_format: GIFPickerViewStore.getSelectedFormat() };
  const value = HTTP.get(request);
  value.then((body) => {
    let categories;
    let gifs;
    ({ categories, gifs } = body.body);
    const obj = DispatcherDefault;
    const obj2 = { type: "GIF_PICKER_TRENDING_FETCH_SUCCESS", trendingCategories: categories, trendingGIFPreview: gifs[0] };
    obj.dispatch(obj2);
  });
}
export function fetchTrendingGIFs(limit) {
  let obj;
  let startTime;
  _require = limit;
  importDefault = Date.now();
  const TRENDING_GIFS = constants4.TRENDING_GIFS;
  if (null != TRENDING_GIFS) {
    let obj2 = {};
    obj2[TRENDING_GIFS] = 1;
    obj = obj2;
  } else {
    obj = {};
  }
  const tmp = AppAnalyticsUtilsDefault;
  const trackWithMetadata = tmp.trackWithMetadata;
  const SEARCH_STARTED = constants.SEARCH_STARTED;
  const obj3 = { search_type: constants3.GIF, load_id: GIFPickerViewStore.getAnalyticsID(), num_modifiers: Object.keys(obj).length, modifiers: obj, gif_provider: require("GifProvider").GIF_PROVIDER };
  const obj4 = require("ExpressionPickerSession");
  const merged = Object.assign(obj4.getSearchSessionPayload());
  const merged1 = Object.assign({});
  trackWithMetadata(SEARCH_STARTED, obj3);
  const HTTP = require("HTTPUtils").HTTP;
  const request = { url: constants2.GIFS_TRENDING_GIFS, query: { media_format: GIFPickerViewStore.getSelectedFormat(), locale: LocaleStore.locale, limit }, oldFormErrors: true, rejectWithError: true };
  ({ media_format: GIFPickerViewStore.getSelectedFormat(), locale: LocaleStore.locale, limit });
  const value = HTTP.get(request);
  value.then((body) => {
    body = body.body;
    const obj = { startTime, limit };
    trackSearchResultViewed(body, constants.TRENDING_GIFS, obj);
    const obj2 = DispatcherDefault;
    obj2.dispatch({ type: "GIF_PICKER_QUERY_SUCCESS", items: body });
  }, () => {
    const obj = startTime(dependencyMap[9]);
    obj.dispatch({ type: "GIF_PICKER_QUERY_FAILURE" });
  });
}
export function gifUrlKey(uri) {
  let str1 = uri;
  const obj = URLUtilsDefault;
  const toURLSafeResult = obj.toURLSafe(uri);
  let tmp4 = uri;
  if (null != toURLSafeResult) {
    const obj2 = AttachmentUrlUtilsAll;
    const tmp5 = importAll;
    if (obj2.isAttachmentPathUrl(toURLSafeResult)) {
      const tmp5Result = tmp5(9274);
      const str = tmp5Result.removeSignedUrlParameters(toURLSafeResult);
      str1 = str.toString();
    }
    tmp4 = str1;
  }
  return tmp4;
}
export function addFavoriteGIF(size, arg1) {
  _require = size;
  let closure_1 = arg1;
  const FrecencyUserSettingsActionCreators = require("UserSettingsProtoActionCreators").FrecencyUserSettingsActionCreators;
  FrecencyUserSettingsActionCreators.updateAsync("favoriteGifs", async (gifs) => addFavoriteGIFToSettings(gifs, size, closure_1), constants5.INFREQUENT_USER_ACTION);
}
export { addFavoriteGIFToSettings };
export function removeFavoriteGIF(uri) {
  _require = uri;
  const FrecencyUserSettingsActionCreators = require("UserSettingsProtoActionCreators").FrecencyUserSettingsActionCreators;
  FrecencyUserSettingsActionCreators.updateAsync("favoriteGifs", async (gifs) => {
    let obj5;
    gifs = gifs.gifs;
    if (uri in gifs.gifs) {
      delete gifs[uri];
    } else {
      const obj = URLUtilsDefault;
      const toURLSafeResult = obj.toURLSafe(uri);
      let tmp6 = tmp;
      if (null != toURLSafeResult) {
        let str1 = tmp;
        const obj2 = AttachmentUrlUtilsAll;
        const tmp7 = importAll;
        if (obj2.isAttachmentPathUrl(toURLSafeResult)) {
          const tmp7Result = tmp7(9274);
          const str = tmp7Result.removeSignedUrlParameters(toURLSafeResult);
          str1 = str.toString();
        }
        tmp6 = str1;
      }
      delete gifs[tmp6];
    }
    const obj3 = { total_num_favorited: obj5.size(gifs.gifs) };
    const track = AnalyticsUtilsDefault.track;
    const GIF_UNFAVORITED = metroRequire.GIF_UNFAVORITED;
    AnalyticsUtilsDefault;
    obj5 = module_12;
    track(GIF_UNFAVORITED, obj3);
  }, constants5.INFREQUENT_USER_ACTION);
}
export function fetchTrendingSearchTerms() {
  let obj;
  const HTTP = HTTPUtils.HTTP;
  const request = { url: metroImportDefault.GIFS_TRENDING_SEARCH, query: obj, oldFormErrors: true, rejectWithError: true };
  obj = { limit: 5, locale: LocaleStore.locale };
  const value = HTTP.get(request);
  value.then((body) => {
    body = body.body;
    const obj = DispatcherDefault;
    obj.dispatch({ type: "GIF_PICKER_TRENDING_SEARCH_TERMS_SUCCESS", items: body });
  });
}
