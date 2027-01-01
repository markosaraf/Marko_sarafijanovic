
import SimulatorFrame from './simulator-frame'
import type { Metadata } from 'next'
import { selectedSimulator } from '@/lib/fsd-settings'
import { simulatorLaunchUrl } from '@/lib/fsd-simulators'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'FSD Simulator | Marko Sarafijanovic',
  description: 'Explore real roads in the FSD driving simulator, starting at Tobelhof in Adliswil.',
  alternates: { canonical: 'https://marko-sarafijanovic.com/fsd' },
}

export default async function SimulatorPage() {
  const simulator = await selectedSimulator()
  const url = simulatorLaunchUrl(simulator.id)
  return <SimulatorFrame name={simulator.name} url={url} releaseNotes={`${simulator.url}/release-notes.html`} />
}
