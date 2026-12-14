import Book from "./BookA";
import BookA from "./BookA";

function BookABC(){
    const BookABCD:Book[]=[
        {id:1, title:'aaaa', author:'ffff'},
        {id:2, title:'bbbb', author:'eeee'},
        {id:3, title:'cccc', author:'dddd'},
        {id:4, title:'dddd', author:'cccc'},
        {id:5, title:'eeee', author:'bbbb'},
        {id:6, title:'ffff', author:'aaaa'}
    ]
    let BookList=BookABCD.map((List:Book)=>(
        <BookA key={List.id} title={List.title}
        author={List.author}/>
    )
    )
    return(
        <div>
            {BookList}
        </div>
    )
}
export default BookABC