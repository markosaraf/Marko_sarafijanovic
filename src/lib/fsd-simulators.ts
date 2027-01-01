import variants from './fsd-variants.json'

export const simulators = variants
export const defaultSimulatorId = 'fsd-cyber-sim-worldwide-real-3d'
export function findSimulator(id: unknown) {
  return typeof id === 'string' ? simulators.find(simulator => simulator.id === id) : undefined
}
export function simulatorOrDefault(id: unknown) {
  return findSimulator(id) ?? findSimulator(defaultSimulatorId)!
}
export function simulatorStart(id: unknown) {
  return id === 'fsd-cyber-sim-little-zurich'
    ? { id: 'zurich-hb', label: 'Zürich HB', coordinates: '47.3777,8.5385' }
    : { id: 'tobelhof-adliswil', label: 'Tobelhof · Adliswil', coordinates: '47.30903,8.53020' }
}
export function simulatorLaunchUrl(id: unknown) {
  const simulator = simulatorOrDefault(id)
  const url = new URL(simulator.url)
  const start = simulatorStart(simulator.id)
  url.searchParams.set('ui', 'ride')
  url.searchParams.set('start', start.id)
  url.searchParams.set('live', start.coordinates)
  return url.href
}
