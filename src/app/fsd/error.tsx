'use client'

import { Localized } from '@/components/language'
export default function SimulatorError({ reset }: { reset: () => void }) {
  return <Localized>{<main style={{ padding: 24 }}><h1>Simulator temporarily unavailable</h1>
    <p>Please try loading it again.</p><button onClick={reset}>Try again</button><p><a href="/">Back to home</a></p>
  </main>}</Localized>
}
