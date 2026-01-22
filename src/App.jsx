import { useState } from "react";

import "./App.css";
import {books} from './books';
import {Book} from './book.jsx';




function App() {
  return (
    <section className="booksies">
      {books.map((book) => {
        return <Book key={book.id} {...book}></Book>;
      })}
    </section>
  );
}


export default App;
