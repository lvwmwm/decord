// Module ID: 12238
// Function ID: 12239
// Name: UserActivitySpotify
// Dependencies: [5, 19, 17, 7778, 21, 1380, 1287, 5950, 12239, 5776, 8704, 1113, 1188, 2]
// Exports: SpotifyPlayButton

// Module 12238 (UserActivitySpotify)
import native from "native" /* 1188 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import react_nativeAll from "react-native" /* 1380 */;
import SpotifyUtils from "SpotifyUtils" /* 12239 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import SpotifyConstants from "SpotifyConstants" /* 7778 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c0, c6, c7;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function attributeInstall() {
  return obj(...arguments);
}
let obj = function _attributeInstall() {
  obj = _asyncToGenerator(async (arg0, value) => {
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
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
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c2 = 1;
            const obj5 = react_nativeAll;
            const Identifier = obj5.getConstants().Identifier;
            const HTTP = HTTPUtils.HTTP;
            const obj4 = { url: metroImportDefault.INSTALL_ATTRIBUTION(Identifier), rejectWithError: true };
            const get = HTTP.get;
            c1 = 2;
            c0 = 1;
            const obj6 = { value: get(obj4), done: false };
            return obj6;
          }
        } else {
          if (1 === tmp3) {
            c2 = 0;
          } else if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 0;
            c0 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c2 = 0;
          }
          c0 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp4) {
        if (0 === c2) {
          c0 = 3;
          throw tmp4;
        } else {
          c1 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function openUrl() {
  return obj(...arguments);
}
obj = function _openUrl() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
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
        let closure_3;
        let fn;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            closure_3 = tmp4;
            fn = closure_2;
            if (closure_2 === undefined) {
              fn = function o() {
                obj = closure_2_1(closure_2_3[7]);
                return obj.openURL(closure_2_7.WEB_OPEN(closure_1_0, closure_1_1, "mobile"));
              };
            }
            closure_3 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = closure_132_7.PLAYER_OPEN(closure_0, closure_1, true, "mobile");
            c5 = 1;
            c6 = 3;
            c7 = 1;
            const obj5 = { value: closure_132_5.openURL(closure_3), done: false };
            return obj5;
          }
        } else if (2 === c6) {
          c5 = 0;
          c7 = 3;
          const obj6 = { value: fn(), done: true };
          return obj6;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c5 = 0;
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp19) {
        if (0 === c5) {
          c7 = 3;
          throw tmp19;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
function openTrack() {
  return obj(...arguments);
}
obj = function _openTrack() {
  let constants;
  obj = _asyncToGenerator(async (arg0) => {
    const sync_id = arg0;
    let c2 = 0;
    let c1 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      if (c1 === 2) {
        c1 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c1 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c1 = 3;
              return { value, done: true };
            } else {
              c3 = 1;
              c2 = 2;
              c1 = 1;
              const obj4 = { value: openUrl(constants.TRACK, sync_id.sync_id), done: false };
              return obj4;
            }
          } else {
            if (1 === tmp3) {
              c3 = 0;
            } else if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c1 = 3;
              return { value, done: true };
            } else {
              c3 = 0;
            }
            c1 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp7) {
          if (0 === c3) {
            c1 = 3;
            throw tmp7;
          } else {
            c2 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function openArtist() {
  return obj(...arguments);
}
obj = function _openArtist() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let obj4;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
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
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            let closure_3 = tmp4;
            closure_0 = closure_2;
            closure_1 = undefined;
            c5 = 1;
            c6 = 2;
            c7 = 1;
            const obj5 = { value: obj4.getSpotifyMetadataFromActivity(closure_0, closure_1), done: false };
            obj4 = SpotifyUtils;
            return obj5;
          }
        } else {
          if (1 === c6) {
            c5 = 0;
          } else if (2 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_1 = value.artist_ids[closure_0];
              c6 = 3;
              c7 = 1;
              const obj7 = { value: closure_132_13(closure_132_8.ARTIST, closure_1), done: false };
              return obj7;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c5 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp16) {
        if (0 === c5) {
          c7 = 3;
          throw tmp16;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function openAlbum() {
  return obj(...arguments);
}
obj = function _openAlbum() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        let album_id;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            album_id = undefined;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj5 = { value: obj4.getSpotifyMetadataFromActivity(closure_0, closure_1), done: false };
            obj4 = SpotifyUtils;
            return obj5;
          }
        } else {
          if (1 === c5) {
            c4 = 0;
          } else if (2 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              album_id = value.album_id;
              c5 = 3;
              c6 = 1;
              const obj7 = { value: closure_131_13(closure_131_8.ALBUM, album_id), done: false };
              return obj7;
            }
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp14) {
        if (0 === c4) {
          c6 = 3;
          throw tmp14;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
({ Linking: hasOwnProperty, View: metroRequire } = react_native);
({ SpotifyEndpoints: metroImportDefault, SpotifyResourceTypes: metroImportAll } = SpotifyConstants);
({ jsx: c9, jsxs: c10 } = Fragment);
const PureComponent = react.PureComponent;
class SpotifyTrack extends PureComponent {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.handleOpenSpotifyTrack = function handleOpenSpotifyTrack() {
      openTrack(require.props.activity);
    };
    return applyArgumentsResult;
  }
  render() {
    const self = this;
    const props = this.props;
    const onPress = props.onPress;
    obj = {
      onPress() {
        if (onPress != null) {
          tmp();
        }
        const result = self.handleOpenSpotifyTrack();
      },
      suppressHighlighting: true,
      children: props.text
    };
    return React4(native.LegacyText, obj);
  }
}
const prototype = SpotifyTrack.prototype;
const PureComponent2 = react.PureComponent;
class SpotifyArtists extends PureComponent2 {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.handleOpenSpotifyArtist = function handleOpenSpotifyArtist(arg0) {
      const props = require.props;
      openArtist(props.activity, props.userId, arg0);
    };
    return applyArgumentsResult;
  }
  renderLink(children, index, arg2) {
    const self = this;
    let closure_1 = index;
    const onPress = this.props.onPress;
    const tmp = authStore;
    const LegacyText = native.LegacyText;
    children = [, ];
    obj = {
      onPress() {
        if (onPress != null) {
          tmp();
        }
        const result = self.handleOpenSpotifyArtist(closure_1);
      },
      suppressHighlighting: true,
      children
    };
    children[0] = React4(native.LegacyText, obj);
    let str = ", ";
    const tmp2 = arg2;
    if (tmp2) {
      str = "";
    }
    children[1] = str;
    return tmp(LegacyText, { children }, index);
  }
  render() {
    const self = this;
    const str = this.props.artists;
    const parts = str.split("; ");
    let closure_0 = parts.length - 1;
    obj = { children: parts.map((item, index) => self.renderLink(item, index, index === closure_0)) };
    const LegacyText = native.LegacyText;
    return React4(LegacyText, obj);
  }
}
const prototype2 = SpotifyArtists.prototype;
const PureComponent3 = react.PureComponent;
class SpotifyAlbum extends PureComponent3 {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.handleOpenSpotifyAlbum = function handleOpenSpotifyAlbum() {
      const props = require.props;
      openAlbum(props.activity, props.userId);
    };
    return applyArgumentsResult;
  }
  render() {
    obj = { onPress: this.handleOpenSpotifyAlbum, suppressHighlighting: true, children: this.props.text };
    return React4(native.LegacyText, obj);
  }
}
const prototype3 = SpotifyAlbum.prototype;
let result = size.fileFinishedImporting("modules/now_playing/native/UserActivitySpotify.tsx");

export { attributeInstall };
export { openUrl };
export { openTrack };
export { openArtist };
export { openAlbum };
export function SpotifyPlayButton(activity) {
  let Button;
  let Icon;
  let intl;
  let obj2;
  let obj3;
  let obj4;
  activity = activity.activity;
  obj = function _handlePress() {
    let sync_id;
    obj = _asyncToGenerator(async (arg0, value) => {
      let v2;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c2;
        try {
          c3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_0 = tmp;
              c2 = 1;
              c1 = 3;
              c3 = 1;
              const obj5 = { value: closure_1_5.openURL(closure_1_7.PLAYER_OPEN(constants.TRACK, sync_id.sync_id)), done: false };
              return obj5;
            }
          } else {
            if (1 === c1) {
              closure_1_11();
              const obj2 = c1(c3[7]);
              obj2.openURL(closure_1_7.APP_STORE);
              c2 = 0;
            } else if (2 === c1) {
              c2 = 0;
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c2 = 0;
            }
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp16) {
          if (0 === c2) {
            c3 = 3;
            throw tmp16;
          } else if (1 === tmp17) {
            c1 = 1;
          } else {
            c1 = 2;
          }
        }
      }
    });
    return obj(...arguments);
  };
  obj = { style: activity.style, children: closure_9(Button, obj2) };
  obj2 = {
    icon: closure_9(Icon, obj3),
    text: intl.formatToPlainString(activity(1113).t.LEgD7t, obj4),
    size: "sm",
    onPress: function handlePress() {
      return obj(...arguments);
    },
    grow: true
  };
  Button = activity(5776).Button;
  obj3 = { source: obj(8704) };
  Icon = activity(5776).Button.Icon;
  intl = activity(1113).intl;
  obj4 = { platform: activity.name };
  return closure_9(closure_6, obj);
}
export { SpotifyTrack };
export { SpotifyArtists };
export { SpotifyAlbum };
