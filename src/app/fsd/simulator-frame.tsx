'use client'

import { Localized } from '@/components/language'
import styles from './simulator.module.css'

export default function SimulatorFrame({ name, url, releaseNotes }: { name: string; url: string; releaseNotes: string }) {
  return <Localized>{<main className={styles.page}>
    <nav className={styles.toolbar} aria-label="Simulator navigation">
      <a href="/">Home</a>
      <span>FSD Simulator</span>
      <a href={releaseNotes} target="_blank" rel="noopener noreferrer">Release notes</a>
      <a href={url} target="_blank" rel="noopener noreferrer">Open full screen ↗</a>
    </nav>
    <iframe className={styles.simulator} src={url} title={`FSD Simulator · ${name}`}
      allow="fullscreen; gamepad" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  </main>}</Localized>
}
