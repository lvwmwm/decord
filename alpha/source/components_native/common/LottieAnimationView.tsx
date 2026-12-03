// Module ID: 6549
// Function ID: 6550
// Name: LottieAnimationView
// Dependencies: [109, 19, 17, 21, 1116, 6550, 2]

// Module 6549 (LottieAnimationView)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import AssetJsonUtils from "AssetJsonUtils" /* 1116 */;
import LottieViewDefault from "LottieView" /* 6550 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = ["source", "style", "collapsable"];
const View = react_native.View;
const jsx = Fragment.jsx;
const PureComponent = react.PureComponent;
class LottieAnimationView extends PureComponent {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.animation = null;
    applyArgumentsResult.setRef = function setRef(animation) {
      applyArgumentsResult.animation = animation;
    };
    return applyArgumentsResult;
  }
  componentDidMount() {
    const self = this;
    const obj = AssetJsonUtils;
    this.stopWaiting = obj.waitForLottieJson(this.props.source, () => self.forceUpdate());
  }
  componentWillUnmount() {
    const stopWaiting = this.stopWaiting;
    if (stopWaiting != null) {
      stopWaiting();
    }
  }
  play() {
    if (null != this.animation) {
      const animation = this.animation;
      animation.play();
    }
  }
  reset() {
    if (null != this.animation) {
      const animation = this.animation;
      animation.reset();
    }
  }
  pause() {
    if (null != this.animation) {
      const animation = this.animation;
      animation.pause();
    }
  }
  resume() {
    if (null != this.animation) {
      const animation = this.animation;
      animation.resume();
    }
  }
  render() {
    let collapsable;
    let source;
    const props = this.props;
    const style = props.style;
    ({ source, collapsable } = props);
    const tmp = _objectWithoutProperties(props, closure_3);
    const obj = AssetJsonUtils;
    const lottieJson = obj.loadLottieJson(source);
    if (null == lottieJson) {
      return null;
    } else {
      let tmp4;
      if (typeof lottieJson === "object") {
        if (!lottieJson.uri) {
          tmp4 = { aspectRatio: lottieJson.w / lottieJson.h };
          const obj2 = { aspectRatio: lottieJson.w / lottieJson.h };
        }
      }
      const items = [tmp4, style];
      const items1 = [tmp4, style];
      LottieViewDefault;
      const merged = Object.assign(tmp);
      return <View style={items} collapsable={collapsable}>{null}</View>;
    }
  }
}
const prototype = LottieAnimationView.prototype;
LottieAnimationView.defaultProps = { autoPlay: true, loop: true, collapsable: false };
const result = size.fileFinishedImporting("components_native/common/LottieAnimationView.tsx");

export default LottieAnimationView;
