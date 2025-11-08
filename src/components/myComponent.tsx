'use client'
import { useCountStore } from '@/stores/count-store/countStore'
import React from 'react'
import { useState } from 'react'

export default function TestComponent() {
    const count = useCountStore(state => state.count)
    const incrementFun = useCountStore(state => state.increment)
    const decrementFun = useCountStore(state => state.decrement)
  return (
    <div className='flex flex-col items-center justify-center  py-2 gap-4 bg-red-400'>
      <h1 className='text-2xl font-bold'>Test Component</h1>
      <p>myComponentCount: {count}</p>
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={incrementFun}>Increment</button>
      <button className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded' onClick={decrementFun}>Decrement</button>
      
    </div>
  )
}
