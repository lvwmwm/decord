// Module ID: 11023
// Function ID: 11024
// Name: FavoriteGIFHooks
// Dependencies: [32, 19, 11024, 12, 11020, 2]
// Exports: useFavoriteGIFCategories, useFavoriteGIFCategoryTiles, useFavoriteGIFs, useIsFavoriteGIF, useShouldShowTooltipOnFavorite, useSortedFavoriteGIFs

// Module 11023 (FavoriteGIFHooks)
import _modDef12 from "module_12" /* 12 */;
import FavoriteGIFCategoryUtils from "FavoriteGIFCategoryUtils" /* 11020 */;
import FrecencyUserSettingsHooks from "FrecencyUserSettingsHooks" /* 11024 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, categoryId;

let closure_5 = {};
let closure_6 = [];
const result = size.fileFinishedImporting("modules/gif_picker/FavoriteGIFHooks.tsx");

export function useFavoriteGIFs(flag) {
  if (flag === undefined) {
    flag = true;
  }
  const obj = FrecencyUserSettingsHooks;
  const favoriteGifs = obj.useFrecencySettings(flag).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = closure_5;
  }
  return gifs;
}
export function useSortedFavoriteGIFs(transformFavoriteGifUrl) {
  _require = transformFavoriteGifUrl;
  let obj = require("FrecencyUserSettingsHooks");
  const favoriteGifs = obj.useFrecencySettings(true).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = closure_5;
  }
  const items = [gifs, transformFavoriteGifUrl];
  return react.useMemo(() => {
    const arr = _modDef12(gifs);
    const mapped = arr.map((src, url) => {
      const obj = { url, src };
      const merged = Object.assign(src);
      src = undefined;
      if (transformFavoriteGifUrl != null) {
        src = tmp2(src.src, url);
      }
      if (src == null) {
        src = src.src;
      }
      return obj;
    });
    const sortByResult = mapped.sortBy("order");
    const iter = sortByResult.reverse();
    return iter.value();
  }, items);
}
export function useShouldShowTooltipOnFavorite() {
  const obj = FrecencyUserSettingsHooks;
  const favoriteGifs = obj.useFrecencySettings().favoriteGifs;
  let flag;
  if (favoriteGifs != null) {
    flag = favoriteGifs.hideTooltip;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export function useIsFavoriteGIF(arg0, flag) {
  if (flag === undefined) {
    flag = true;
  }
  if (flag === undefined) {
    flag = true;
  }
  const obj = FrecencyUserSettingsHooks;
  const favoriteGifs = obj.useFrecencySettings(flag).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = closure_5;
  }
  return null != gifs[arg0];
}
export function useFavoriteGIFCategories(flag) {
  if (flag === undefined) {
    flag = true;
  }
  let categories;
  const obj = categories(11024);
  const favoriteGifs = obj.useFrecencySettings(flag).favoriteGifs;
  categories = undefined;
  if (favoriteGifs != null) {
    categories = favoriteGifs.categories;
  }
  if (categories == null) {
    categories = closure_6;
  }
  const items = [categories];
  return react.useMemo(() => {
    const obj = categories(memo[4]);
    return obj.sortFavoriteGIFCategories(categories);
  }, items);
}
export function useFavoriteGIFCategoryTiles(arg0) {
  let closure_0;
  let first;
  let memo;
  let memo2;
  _require = arg0;
  let tmp2 = memo;
  const tmp = _require;
  let obj = require("FrecencyUserSettingsHooks");
  const favoriteGifs = obj.useFrecencySettings(true).favoriteGifs;
  let gifs;
  if (favoriteGifs != null) {
    gifs = favoriteGifs.gifs;
  }
  if (gifs == null) {
    gifs = memo2;
  }
  const tmpResult = tmp(tmp2[2]);
  const favoriteGifs2 = tmpResult.useFrecencySettings(true).favoriteGifs;
  let categories;
  if (favoriteGifs2 != null) {
    categories = favoriteGifs2.categories;
  }
  if (categories == null) {
    categories = closure_6;
  }
  let items = [categories];
  memo = first.useMemo(() => {
    const obj = categories(memo[4]);
    return obj.sortFavoriteGIFCategories(categories);
  }, items);
  let items1 = [arg0, gifs, memo];
  const memo1 = first.useMemo(() => {
    let favoriteGIFCategoryTiles = null;
    if (memo.length > 0) {
      const obj = FavoriteGIFCategoryUtils;
      favoriteGIFCategoryTiles = obj.getFavoriteGIFCategoryTiles(closure_0, gifs, tmp);
    }
    return favoriteGIFCategoryTiles;
  }, items1);
  const tmp7 = memo1(first.useState({}), 2);
  const obj3 = first;
  first = tmp7[0];
  const items2 = [memo1, first];
  const tmp9 = tmp7[1];
  memo2 = first.useMemo(() => {
    let tiles;
    const _Object = Object;
    if (memo1 != null) {
      tiles = memo1.tiles;
    }
    if (tiles == null) {
      tiles = [];
    }
    return fromEntries(tiles.map((categoryId) => {
      categoryId = categoryId.categoryId;
      const items1 = [categoryId, ];
      const items = categoryId.items;
      let src;
      const pickFavoriteGIFCategoryCover = closure_0(memo[4]).pickFavoriteGIFCategoryCover;
      closure_0(memo[4]);
      if (first[categoryId] != null) {
        src = tmp2.src;
      }
      items1[1] = pickFavoriteGIFCategoryCover(items, src);
      return items1;
    }));
  }, items2);
  const obj4 = gifs(tmp2[3]);
  if (!obj4.isEqual(memo2, first)) {
    tmp9(memo2);
  }
  const items3 = [memo1, memo2];
  return obj3.useMemo(() => {
    let tiles;
    let tmp2 = null;
    if (null != memo1) {
      let obj = {
        tiles: tiles.map((categoryId) => {
            categoryId = categoryId.categoryId;
            const obj = { categoryId, name: categoryId.name };
            const merged = Object.assign(memo2[categoryId]);
            return obj;
          }),
        uncategorized: memo1.uncategorized
      };
      tiles = tmp.tiles;
      tmp2 = obj;
    }
    return tmp2;
  }, items3);
}
