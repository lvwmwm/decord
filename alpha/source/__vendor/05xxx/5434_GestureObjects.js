// Module ID: 5434
// Function ID: 5435
// Name: GestureObjects
// Dependencies: [5435, 5436, 5437, 5438, 5439, 5440, 5441, 5442, 5443, 5346, 5323]

// Module 5434 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 5323 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 5346 */;
import TapGesture from "TapGesture" /* 5435 */;
import PanGesture from "PanGesture" /* 5436 */;
import PinchGesture from "PinchGesture" /* 5437 */;
import RotationGesture from "RotationGesture" /* 5438 */;
import FlingGesture from "FlingGesture" /* 5439 */;
import LongPressGesture from "LongPressGesture" /* 5440 */;
import ForceTouchGesture from "ForceTouchGesture" /* 5441 */;
import NativeGesture from "NativeGesture" /* 5442 */;
import ManualGesture from "ManualGesture" /* 5443 */;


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
