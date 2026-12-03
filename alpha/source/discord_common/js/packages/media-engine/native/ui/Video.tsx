// Module ID: 5391
// Function ID: 5392
// Name: Video
// Dependencies: [5392, 2]

// Module 5391 (Video)
import DirectVideoDefault from "DirectVideo" /* 5392 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
