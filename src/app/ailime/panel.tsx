'use client'

import { Localized } from '@/components/language'
import { useEffect, useState } from 'react'
import { defaultSimulatorId, simulatorOrDefault, simulatorStart, simulators } from '@/lib/fsd-simulators'
import styles from './panel.module.css'
export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(true)
  const [message, setMessage] = useState('')
  const [simulatorId, setSimulatorId] = useState(defaultSimulatorId)
  const [savedSimulatorId, setSavedSimulatorId] = useState(defaultSimulatorId)
  const [showSimulatorSettings, setShowSimulatorSettings] = useState(false)
  function receive(data: { authenticated?: boolean; enabled?: boolean; simulatorId?: string }) {
    setAuthenticated(!!data.authenticated)
    if (typeof data.enabled === 'boolean') setEnabled(data.enabled)
    if (data.simulatorId) { setSimulatorId(data.simulatorId); setSavedSimulatorId(data.simulatorId) }
  }
  useEffect(() => {
    fetch('/api/ailime', { cache: 'no-store' }).then(r => r.json()).then(data => {
      receive(data)
      if (data.error) setMessage(data.error)
    }).catch(() => setMessage('Unable to connect. Please reload.')).finally(() => setBusy(false))
  }, [])
  async function submit(action: string, value?: boolean) {
    setBusy(true); setMessage('')
    try {
      const response = await fetch('/api/ailime', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ...(action === 'login' ? { password } : {}), ...(action === 'simulator' ? { simulatorId } : {}), enabled: value }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Unable to save.')
      receive(data); setPassword('')
      if (action === 'toggle') setMessage(data.enabled ? 'User counter is visible.' : 'User counter is hidden.')
      if (action === 'simulator') setMessage('Simulator saved. Visitors opening /fsd will load this version.')
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to save.') }
    finally { setBusy(false) }
  }
  return <Localized>{<main className={styles.page}><section className={styles.panel}>
    <a href="/">Back to home</a><h1>Site controls</h1>
    {authenticated ? <>
      <h2>Quizlet Gravity user counter</h2>
      <label className={styles.toggle}><input type="checkbox" checked={enabled} disabled={busy} onChange={event => void submit('toggle', event.target.checked)} />Show user count on the homepage</label>
      <p>Includes active accounts and guests. Applies to both homepage themes.</p>
      <h2>FSD Simulator</h2>
      <form onSubmit={event => { event.preventDefault(); void submit('simulator') }}>
        <label htmlFor="fsd-simulator">Simulator loaded at /fsd</label>
        <select id="fsd-simulator" value={simulatorId} disabled={busy} onChange={event => setSimulatorId(event.target.value)}>
          {simulators.map(simulator => <option key={simulator.id} value={simulator.id}>{simulator.name}</option>)}
        </select>
        <button disabled={busy || simulatorId === savedSimulatorId}>Save simulator</button>
      </form>
      <p>Start location: {simulatorStart(simulatorId).label}</p>
      <p><a href="/fsd" target="_blank" rel="noopener noreferrer">Open simulator</a> · <a href={`${simulatorOrDefault(savedSimulatorId).url}/ailime`} target="_blank" rel="noopener noreferrer">Simulator settings</a></p>
      <p>Simulator settings retain the existing controls for traffic, vehicles, buildings, camera and font. Use the existing simulator sign-in.</p>
      <details onToggle={event => setShowSimulatorSettings(event.currentTarget.open)}>
        <summary>Simulator settings</summary>
        {showSimulatorSettings && <iframe className={styles.simulatorSettings} key={savedSimulatorId}
          src={`${simulatorOrDefault(savedSimulatorId).url}/ailime`} title="Simulator settings"
          referrerPolicy="strict-origin-when-cross-origin" />}
      </details>
      <button disabled={busy} onClick={() => void submit('logout')}>Sign out</button>
    </> : <form onSubmit={event => { event.preventDefault(); void submit('login') }}><label htmlFor="admin-password">Password</label><input id="admin-password" type="password" autoComplete="current-password" required disabled={busy} maxLength={256} value={password} onChange={event => setPassword(event.target.value)} /><button disabled={busy}>{busy ? 'Please wait…' : 'Sign in'}</button></form>}
    <p role="status">{message}</p>
  </section></main>}</Localized>
}
