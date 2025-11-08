'use client'
import React from 'react'
import { useNewBookStore } from '@/stores/bookStore/bookstore'
import { useRef } from 'react'
import { v4 as uuidv4 } from 'uuid'

function NewBookStore() {
    const { books, addBook , removeBook} = useNewBookStore();
    const titleRef = useRef<HTMLInputElement>(null);
    const authorRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const title = titleRef.current?.value;
        const author = authorRef.current?.value;
        
        if (!title || !author) return;

        const newBook = {
            id: uuidv4(),
            title,
            author
        };
        
        addBook(newBook);
        
        // Clear inputs
        if (titleRef.current) titleRef.current.value = '';
        if (authorRef.current) authorRef.current.value = '';
    }

    return (
        <div className='max-w-xl mx-auto p-4 flex flex-col items-center justify-center min-h-screen py-2 w-full gap-4'>
            <h1 className='text-2xl font-bold text-blue-400'>My Book Store</h1>
            <div className='w-full'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col gap-2 w-full'>
                        <label htmlFor="title">Book Title</label>
                        <input 
                            type="text"
                            id="title"
                            ref={titleRef}
                            className='border-2 border-blue-400 rounded-md p-2' 
                            required
                        />
                    </div>
                    <div className='flex flex-col gap-2 w-full mt-3'>
                        <label htmlFor="author">Author Name</label>
                        <input 
                            type="text"
                            id="author"
                            ref={authorRef}
                            className='border-2 border-blue-400 rounded-md p-2' 
                            required
                        />
                    </div>
                    <div>
                        <button 
                            type="submit" 
                            className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-3'
                        >
                            Add New Book
                        </button>
                    </div>
                </form>
                
                {books.length > 0 ? (
                    <div className='mt-4'>
                        <h1 className='text-2xl font-bold'>Book Collection</h1>
                        <div className='flex  flex-col gap-2 mt-3'>
                            {books.map((book) => (
                                <div key={book.id} className='grid grid-cols-3 border-2 border-blue-400 rounded-md p-2'>
                                    <h1 className='text-lg font-bold'>{book.title}</h1>
                                    <p>{book.author}</p>
                                    <button onClick={() =>{removeBook(book.id)}} className='bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded'>Remove</button>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <h1 className='text-lg font-bold mt-4'>No Books Available</h1>
                )}

            </div>
        </div>
    )
}

export default NewBookStore;