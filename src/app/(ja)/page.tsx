import ProfilePage from '../../components/ProfilePage';
import { buildProfileMetadata } from '../profile-metadata';

export const metadata = buildProfileMetadata('ja');

export default function Page() {
  return <ProfilePage locale="ja" />;
}
