import { UpdatePrompt } from '@nmeowt/kami-ui';

// An app passes its own build id and publishes /version.json; here the check is faked.
export default function Demo() {
  return <UpdatePrompt buildId="1" check={async () => '2'} className="static w-full max-w-md" />;
}
