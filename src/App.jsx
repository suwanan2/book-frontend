import './App.css';
import { useState,useEffect} from 'react';
function App() {
  const [book,setBook]=useState([]);
  useEffect(()=>{

     const fetchData = async () => {
      try {
        const response = await fetch("https://verbose-palm-tree-g4vp9rvw9ppc7x4-5000.app.github.dev/books");

        // Check if the response is OK (status 200–299)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        setBook(result.books); // Save data to state
      } catch (err) {
        console.logo(err.message); // Save error message
      } finally {
        //setLoading(false); // Stop loading
      }
    };

    fetchData();
},[]);
const bookList = book.map((b, index) => (
  <div className="book-card" key={b.id || index}>
    <img src={b.image_url} alt={b.title} />
    <div className="book-info">
      <h3>{b.title}</h3>
      <p className="author">{b.author}</p>
      <p className="price">${b.price}</p>
    </div>
  </div>
));
console.log(book);
  return (
    <div className="App">
      <header className="site-header">
        <div className="header-content">
          <h1 className="site-title">Welcome to My Bookstore</h1>
          <nav className="categories-nav">
            <a href="#">Fiction</a>
            <a href="#">Non-fiction</a>
            <a href="#">Sci-fi</a>
            <a href="#">Children</a>
          </nav>
          <div className="search-box">
            <input type="text" placeholder="Search books..." />
          </div>
        </div>
      </header>

      <main>
        <div className="books-grid">
          {bookList}
        </div>
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} My Bookstore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
