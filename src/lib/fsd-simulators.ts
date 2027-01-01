import variants from './fsd-variants.json'

export const simulators = variants
export const defaultSimulatorId = 'fsd-cyber-sim-worldwide-real-3d'
export function findSimulator(id: unknown) {
  return typeof id === 'string' ? simulators.find(simulator => simulator.id === id) : undefined
}
export function simulatorOrDefault(id: unknown) {
  return findSimulator(id) ?? findSimulator(defaultSimulatorId)!
}
export function simulatorLaunchUrl(id: unknown) {
  const url = new URL(simulatorOrDefault(id).url)
  url.searchParams.set('start', 'tobelhof-adliswil')
  url.searchParams.set('live', '47.30903,8.53020')
  return url.href
}
