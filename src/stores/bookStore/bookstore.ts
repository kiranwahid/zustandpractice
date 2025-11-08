import { create } from 'zustand';

// First store (counter for books)
interface BookStoreState {
  numberOfBooks: number;
  addBook: () => void;
  sellBook: () => void;
}

const useBookStore = create<BookStoreState>((set) => ({
  numberOfBooks: 0,
  addBook: () => set((state) => ({ numberOfBooks: state.numberOfBooks + 1 })),
  sellBook: () => set((state) => ({ numberOfBooks: state.numberOfBooks - 1 })),
}));

// Second store (actual book collection)
interface Book {
  id: number;
  title: string;
  author: string;
}

interface BookCollectionState {
  books: Book[];
}

const useNewBookStore = create<BookCollectionState>((set) => ({
  books: [],
  addBook: (book: Book) => set((state) => ({
    books: [book, ...state.books]
  })),
  removeBook: (id:number) => set((state) => ({
    books: state.books.filter((book) => book.id !== id)
  })),
  
})); 

export { useBookStore, useNewBookStore };