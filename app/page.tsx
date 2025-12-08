"use client";//Enables client 
// Import React hooks
// useState = stores values
// FormEvent = typeScript type for form submission
import { useState, FormEvent } from "react";

//structure of book return from API
type Book = {
  key: string;
  title: string;
  author_name?: string[];
  isbn?: string[];
};

export default function HomePage() {//home page component 
  const [query, setQuery] = useState("");//stores user serach input 
  const [results, setResults] = useState<Book[]>([]);//search results from API 
  
  //handles book search form submission
  async function handleSearch(e: FormEvent) {
    e.preventDefault();//prevents the page from refreshing 
    if (!query.trim()) return;//stops if values are empty 

    
    //sends GET reuest to api with query 
    const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
    const data = await res.json();//converts api to json
    setResults(data.docs || []);//saves book results 
   
  }

  return (
    <div className="card"> {/* div class */}
      <h2>Book Finder</h2> {/* heading  */}

      <form onSubmit={handleSearch}> {/* html form using function handleSearch */}
        <input
          value={query} /* runs and stores query */
          onChange={(e) => setQuery(e.target.value)} /*runs when user types*/
          placeholder="Search by title or author"/*text in the box  */
        />
        <button type="submit">Search</button> {/* Submit button */}
      </form> {/* end of form*/}
      <ul>{/* display the results */}
        {results.map((book) => (
          <li key={book.key}>
            <strong>{book.title}</strong> —{" "}
            {book.author_name?.[0] ?? "Unknown"}
          </li>
        ))}
      </ul>

      <hr />
{/*Link to review page*/}
      <a href="/reviews">Go to Reviews</a>
    </div>
  );
}
