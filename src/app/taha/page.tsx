'use client'
import { useCountStore } from '@/stores/count-store/countStore'
import React from 'react'

function Taha() {
    const count = useCountStore(state => state.count)
  return (
    <div>
      <h1>my count is {count}</h1>
    </div>
  )
}

export default Taha
