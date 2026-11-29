import React, { useEffect, useState } from "react";
import { getAllBooks } from "../services/bookService";

import Container from "../component/Container";
import Card from "../component/Card";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await getAllBooks();
        setBooks(res.data.books);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBooks();
  }, []);

  console.log(books);

  return (
    <Container className="py-4">
      {books.length}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book) => (
          <Card key={book._id} book={book} />
        ))}
      </div>
    </Container>
  );
};

export default Home;
