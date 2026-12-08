// Module ID: 13296
// Function ID: 13297
// Name: useMentionSuggestionsAnnouncement
// Dependencies: [19, 5198, 1113, 2]
// Exports: default

// Module 13296 (useMentionSuggestionsAnnouncement)
import intl2 from "intl" /* 1113 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5198 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let react = react_mod;
const result = size.fileFinishedImporting("modules/autocompleter/native/useMentionSuggestionsAnnouncement.tsx");

export default function useMentionSuggestionsAnnouncement(arg0, arg1, arg2) {
  let closure_2;
  let closure_0 = arg0;
  let closure_1 = arg1;
  react = arg2;
  const ref = react.useRef(null);
  const items = [arg0, arg1, arg2];
  const effect = react.useEffect(() => {
    let query;
    let wasCorrected;
    const tmp = wasCorrected;
    if (tmp) {
      if (null != query) {
        const current = ref.current;
        query = undefined;
        if (current != null) {
          query = current.query;
        }
        wasCorrected = tmp8;
        let num = 500;
        const _setTimeout = setTimeout;
        if (0 === closure_2) {
          num = 1500;
        }
        query = _setTimeout(() => {
          const obj = { query, resultCount: count, wasCorrected };
          ref.current = obj;
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          const announce = AccessibilityAnnouncer.announce;
          const intl = intl2.intl;
          const obj2 = { count };
          announce(intl.formatToPlainString(intl2.t.VRczbQ, obj2), "polite");
        }, num);
        return () => clearTimeout(query);
      }
    } else {
      ref.current = null;
    }
  }, items);
};
export const MENTION_SUGGESTIONS_ANNOUNCEMENT_DELAY_MS = 500;
export const MENTION_SUGGESTIONS_EMPTY_ANNOUNCEMENT_DELAY_MS = 1500;
