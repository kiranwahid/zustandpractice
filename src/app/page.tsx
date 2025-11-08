
// import TestComponent from '@/components/TestComponent'
// import MyComponent from '@/components/myComponent'
// import React from 'react'

// function Home() {
//   return (
// <>
// <div className='flex  items-center justify-center min-h-screen py-2 w-full gap-4'>
//       <TestComponent />
//       <MyComponent/>

      
//     </div>
// </>
//   )
// }

// export default Home

// 'use client'
// import React from 'react'
// import { useBookStore } from '@/stores/bookStore/bookstore'

// function Home() {
//   const numberOfBook = useBookStore((state) => state.numberOfBooks)
//   const addBook = useBookStore((state) => state.addBook)
//   const sellBook = useBookStore((state) => state.sellBook)

//   return (
// <>
// <div className='flex flex-col items-center justify-center min-h-screen py-2 w-full gap-4'>
//       <h1 className='text-2xl font-bold'>State Managment</h1>
//       <h1 className='text-2xl font-bold'>Using Zustand</h1>
//       <h1 className='text-2xl font-bold'>Number of Books: {numberOfBook}</h1>
//       <div className='flex items-center justify-center py-2 gap-4'>
//       <button onClick={() => addBook()} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Add Book in Store</button>
//       <button onClick={() => sellBook()} className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'>Sell Book</button>
      
//       </div>
//     </div>
// </>
//   )
// }

// export default Home


'use client'
import React, { useEffect, useState } from 'react'
import { TailSpin } from 'react-loader-spinner'; // You can install this package for a spinner
import { useBookStore } from '@/stores/bookStore/bookstore'

function Home() {
  const [isClient, setIsClient] = useState(false);
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    setIsClient(true); // Ensures client-side rendering
    setLoading(false); // Set loading to false once the component is mounted
  }, []);

  // Zustand store values
  const numberOfBooks = useBookStore((state) => state.numberOfBooks);
  const addBook = useBookStore((state) => state.addBook);
  const sellBook = useBookStore((state) => state.sellBook);

  // Prevent rendering until the component is mounted on the client-side


  if (!isClient || loading) {
    return (
      <div className='flex justify-center items-center min-h-screen'>
        <TailSpin height="80" width="80" color="blue" ariaLabel="loading" />
      </div>
    );
  }
  
  return (
    <>
      <div className='flex flex-col items-center justify-center min-h-screen py-2 w-full gap-4'>
        <h1 className='text-2xl font-bold'>State Management</h1>
        <h2 className='text-2xl font-bold'>Using Zustand</h2>
        <h3 className='text-2xl font-bold'>Number of Books: {numberOfBooks}</h3>
        <div className='flex items-center justify-center py-2 gap-4'>
          <button
            onClick={addBook}
            className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
          >
            Add Book to Store
          </button>
          <button
            onClick={sellBook}
            disabled={numberOfBooks === 0}
            className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-400 disabled:cursor-not-allowed'
          >
            Sell Book
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
