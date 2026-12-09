import React, {lazy, Suspense} from 'react'

import {AvailabilityProps} from '../helpers/types'

// Availability imports sanity's internals `/lazy` entry, which must stay out of the initial load
const Availability = lazy(() => import('./Availability'))

export default function AvailabilityInput(props: AvailabilityProps) {
  return (
    <Suspense fallback={null}>
      <Availability {...props} />
    </Suspense>
  )
}
