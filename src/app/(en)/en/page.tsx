import ProfilePage from '../../../components/ProfilePage';
import { buildProfileMetadata } from '../../profile-metadata';

export const metadata = buildProfileMetadata('en');

export default function Page() {
  return <ProfilePage locale="en" />;
}
