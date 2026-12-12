import { getAllAgents } from './settingsActions';
import { getFormConfigSync } from '@/lib/formConfig';
import SettingsClient from './SettingsClient';
import ChangePasswordCard from './ChangePasswordCard';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const agents = await getAllAgents();
  const config = getFormConfigSync();
  return (
    <>
      <SettingsClient initialAgents={agents as any} initialConfig={config} />
      <ChangePasswordCard />
    </>
  );
}
