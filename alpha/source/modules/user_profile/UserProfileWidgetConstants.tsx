// Module ID: 7928
// Function ID: 7929
// Name: UserProfileWidgetConstants
// Dependencies: [2173, 7926, 1114, 2674, 2]
// Exports: widgetShowsGameDetails, widgetSupportsComment, widgetSupportsTags

// Module 7928 (UserProfileWidgetConstants)
import intl2 from "intl" /* 1114 */;
import _modDef2674 from "module_2674" /* 2674 */;
import WidgetType from "WidgetType" /* 7926 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import size from "module_2" /* 2 */;

const items = [WidgetType.WidgetType.CLIPS_GALLERY, WidgetType.WidgetType.APPLICATION, WidgetType.WidgetType.FAVORITE_GAMES, WidgetType.WidgetType.PLAYED_GAMES, WidgetType.WidgetType.CURRENT_GAMES, WidgetType.WidgetType.WANT_TO_PLAY_GAMES];
const items1 = [];
const obj = {
  [WidgetType.WidgetType.FAVORITE_GAMES]: () => {
    const intl = intl2.intl;
    return intl.string(intl2.t.Rpf6Ak);
  },
  [WidgetType.WidgetType.CURRENT_GAMES]: () => {
    const intl = intl2.intl;
    return intl.string(intl2.t.zs6NsE);
  },
  [WidgetType.WidgetType.WANT_TO_PLAY_GAMES]: () => {
    const intl = intl2.intl;
    return intl.string(intl2.t.I509Dl);
  },
  [WidgetType.WidgetType.PLAYED_GAMES]: () => {
    const intl = intl2.intl;
    return intl.string(intl2.t.QTq6Pf);
  },
  [WidgetType.WidgetType.APPLICATION]: (applicationId) => {
    const application = ApplicationStore.getApplication(applicationId.applicationId);
    let str;
    if (application != null) {
      str = application.name;
    }
    if (str == null) {
      str = "";
    }
    return str;
  },
  [WidgetType.WidgetType.CLIPS_GALLERY]: () => {
    const intl = intl2.intl;
    return intl.string(_modDef2674.zY8Ghg);
  }
};
items1[0] = WidgetType.WidgetType.FAVORITE_GAMES;
const items2 = [WidgetType.WidgetType.CURRENT_GAMES, WidgetType.WidgetType.FAVORITE_GAMES, WidgetType.WidgetType.CLIPS_GALLERY];
const result = size.fileFinishedImporting("modules/user_profile/UserProfileWidgetConstants.tsx");

export const WIDGET_SORT_ORDER = items;
export const WIDGET_TITLES_BY_TYPE = obj;
export const WIDGETS_SUPPORTING_COMMENT = items1;
export const WIDGETS_SUPPORTING_TAGS = items2;
export function widgetSupportsComment(arg0) {
  return items1.includes(arg0);
}
export function widgetSupportsTags(arg0) {
  return items2.includes(arg0);
}
export function widgetShowsGameDetails(type) {
  const hasItem = items1.includes(type) || items2.includes(type);
  return hasItem;
}
