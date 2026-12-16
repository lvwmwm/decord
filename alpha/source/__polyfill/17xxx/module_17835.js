// Module ID: 17835
// Function ID: 17836
// Dependencies: [9009, 17836]
// Exports: getYoutubeMeta

// Module 17835
import _regeneratorRuntime2 from "_regeneratorRuntime" /* 17836 */;
import module_9009 from "module_9009" /* 9009 */;

let sent;

let _regeneratorRuntime = module_9009(_regeneratorRuntime2);

export function getYoutubeMeta(arg0) {
  let closure_0;
  _regeneratorRuntime = arg0;
  let _default = _regeneratorRuntime.default;
  return _default.async(async function getYoutubeMeta$(next) {
    next = next.next;
    next.prev = next;
    while (0 !== next) {
      if (2 === next) {
        sent = next.sent;
        next.next = 5;
        let _default = _regeneratorRuntime.default;
        return _default.awrap(sent.json());
      } else if (5 === next) {
        let str = "return";
        return next.abrupt("return", next.sent);
      } else {
        return next.stop();
      }
    }
    next.next = 2;
    const _default2 = _regeneratorRuntime.default;
    return _default2.awrap(fetch("https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=" + closure_0 + "&format=json"));
  }, null, null, null, Promise);
}
