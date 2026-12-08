// Module ID: 11118
// Function ID: 11119
// Name: GifPickerUtils
// Dependencies: [2]
// Exports: filterFavoriteGIFsByQuery

// Module 11118 (GifPickerUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/gif_picker/GifPickerUtils.tsx");

export const FAVORITE_GIFS_TILE_FALLBACK_SRC = "https://media.giphy.com/media/1TOSaJsWtnhe0/giphy.gif";
export function filterFavoriteGIFsByQuery(favorites, first2) {
  if ("" === first2) {
    return favorites;
  } else {
    let str = first2.toLowerCase();
    let closure_0 = str.replace(/[-_ ]/g, "");
    return favorites.filter((url) => {
      const str = url.url;
      const str2 = str.toLowerCase();
      const replaced = str2.replace(/[-_]/g, "");
      return replaced.includes(closure_0);
    });
  }
}
