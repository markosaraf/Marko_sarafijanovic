import 'server-only'
import { counterDb } from './portfolio-counter'
import { simulatorOrDefault } from './fsd-simulators'

export async function selectedSimulator() {
  const result = await counterDb().query('SELECT fsd_simulator FROM portfolio.settings WHERE id = true')
  return simulatorOrDefault(result.rows[0]?.fsd_simulator)
}
