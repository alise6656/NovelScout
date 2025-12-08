import { NextResponse } from "next/server";//how next.js sends responses from api route
//function handles GET request to /api/search
export async function GET(request: Request) {
  //query parameters e.g /api/search?query=harry+potter
  const { searchParams } = new URL(request.url);
  //gets the query from the URL
  const query = searchParams.get("query");

//if query is empty returns a empty list
  if (!query) {
    return NextResponse.json({ docs: [] });
  }
//sends a request to open library search api 
  try {
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`
    );
    //converts data into jscon
    const data = await res.json();

    //returns only the feilds needed
    return NextResponse.json({
      docs: data.docs.map((d: any) => ({
        key: d.key,//unique Openlibrary ID
        title: d.title,//Book title
        author_name: d.author_name,//author name 
        isbn: d.isbn,//ISBN number if it is avaiable 
      })),
    });
  } catch (error) {//if error then empty list with http 500 error 
    return NextResponse.json({ docs: [] }, { status: 500 });
  }
}
