import { NextResponse } from "next/server";//how next.js sends responses from api route
import { supabase } from "@/lib/supabaseClient";//imports supabase client 

// GET= fetch all reviews
export async function GET() {
  const { data, error } = await supabase//data is the row from table and await is waiting from responds from supabase
    .from("reviews")//gets reviews table 
    .select("*")//selects everything
    .order("created_at", { ascending: false });//orders by newest one 

  if (error) {//if error 
    return NextResponse.json({ error: error.message }, { status: 500 });
  }//use http status 500 as error

  return NextResponse.json(data);//if no error them the result is displayed
}

// POST= add a new review activates when user clicks add review
export async function POST(request: Request) {
  const body = await request.json();//converts json into javascript objects


  const { title, author, isbn, rating, review } = body;//gets feilds from request 

  if (!title || !rating) {//checks if title and rating have been inserted 
    return NextResponse.json(//sends error message
      { error: "Title and rating are required" },//prints this error message 
      { status: 400 }//along with http status 400
    );
  }

  const { data, error } = await supabase.from("reviews").insert([//inserts data into supabase
    {
      title,
      author,
      isbn,
      rating,
      review,
    },
  ]);

  if (error) {//if insert fails return error using http 500
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
//data is inserted into review and end of POST request
  return NextResponse.json({ success: true, data });
}
