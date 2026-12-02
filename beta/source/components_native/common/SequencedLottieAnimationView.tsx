// Module ID: 14892
// Function ID: 14893
// Name: SequencedLottieAnimationView
// Dependencies: [109, 19, 17, 21, 1116, 5687, 2]

// Module 14892 (SequencedLottieAnimationView)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import AssetJsonUtils from "AssetJsonUtils" /* 1116 */;
import LottieViewDefault from "LottieView" /* 5687 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = ["source", "style"];
const View = react_native.View;
const jsx = Fragment.jsx;
const PureComponent = react.PureComponent;
class SequencedLottieAnimationView extends PureComponent {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.animationRef = null;
    applyArgumentsResult.currentScene = applyArgumentsResult.props.nextScene;
    applyArgumentsResult.isUnmounted = false;
    applyArgumentsResult.handleComplete = function handleComplete() {
      const onSceneComplete = applyArgumentsResult.props.onSceneComplete;
      if (null != onSceneComplete) {
        onSceneComplete(applyArgumentsResult.currentScene);
      }
    };
    applyArgumentsResult.handleSetRef = function handleSetRef(animationRef) {
      applyArgumentsResult.animationRef = animationRef;
    };
    return applyArgumentsResult;
  }
  componentDidMount() {
    const self = this;
    const props = this.props;
    const source = props.source;
    this.playScene(props.nextScene);
    const obj = AssetJsonUtils;
    this.stopWaiting = obj.waitForLottieJson(source, () => self.forceUpdate(() => self.playScene(self.currentScene)));
  }
  componentWillUnmount() {
    const stopWaiting = this.stopWaiting;
    if (stopWaiting != null) {
      stopWaiting();
    }
  }
  componentDidUpdate() {
    const self = this;
    const nextScene = this.props.nextScene;
    if (nextScene !== this.currentScene) {
      self.playScene(nextScene);
    }
  }
  playScene(nextScene) {
    const self = this;
    const sceneSegments = this.props.sceneSegments;
    let tmp3 = null == this.animationRef;
    if (!tmp3) {
      tmp3 = nextScene !== self.currentScene && sceneSegments[nextScene].BEG === sceneSegments[this.currentScene].BEG && sceneSegments[nextScene].END === sceneSegments[this.currentScene].END;
    }
    if (!tmp3) {
      const animationRef = self.animationRef;
      animationRef.play(sceneSegments[nextScene].BEG, sceneSegments[nextScene].END);
    }
    self.currentScene = nextScene;
  }
  render() {
    const props = this.props;
    const style = props.style;
    const source = props.source;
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
      ({ handleSetRef: obj4.ref, handleComplete: obj4.onAnimationFinish } = this);
      return <View style={items}>{null}</View>;
    }
  }
}
const prototype = SequencedLottieAnimationView.prototype;
SequencedLottieAnimationView.defaultProps = { autoPlay: true };
const result = size.fileFinishedImporting("components_native/common/SequencedLottieAnimationView.tsx");

export default SequencedLottieAnimationView;
