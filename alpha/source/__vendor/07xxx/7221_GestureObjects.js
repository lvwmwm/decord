// Module ID: 7221
// Function ID: 7222
// Name: GestureObjects
// Dependencies: [7222, 7223, 7224, 7225, 7226, 7227, 7228, 7229, 7230, 7133, 7110]

// Module 7221 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7110 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7133 */;
import TapGesture from "TapGesture" /* 7222 */;
import PanGesture from "PanGesture" /* 7223 */;
import PinchGesture from "PinchGesture" /* 7224 */;
import RotationGesture from "RotationGesture" /* 7225 */;
import FlingGesture from "FlingGesture" /* 7226 */;
import LongPressGesture from "LongPressGesture" /* 7227 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7228 */;
import NativeGesture from "NativeGesture" /* 7229 */;
import ManualGesture from "ManualGesture" /* 7230 */;


export const GestureObjects = {
  Tap() {
    const tapGesture = new TapGesture.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new PanGesture.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new PinchGesture.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new RotationGesture.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new FlingGesture.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new LongPressGesture.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new ForceTouchGesture.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new NativeGesture.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new ManualGesture.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new hoverGestureHandlerProps.HoverGesture();
    return hoverGesture;
  },
  Race() {
    const items = [...arguments];
    return ComposedGesture.ComposedGesture(...items);
  },
  Simultaneous() {
    const items = [...arguments];
    return ComposedGesture.SimultaneousGesture(...items);
  },
  Exclusive() {
    const items = [...arguments];
    return ComposedGesture.ExclusiveGesture(...items);
  }
};
