import { VideoPlayer } from '@nmeowt/kami-ui';
// Sample video for the docs site. In your app, pass your own video URL to `src`.
import sample from './sample.mp4';

export default function Demo() {
  return <VideoPlayer className="max-w-xl" src={sample} />;
}
