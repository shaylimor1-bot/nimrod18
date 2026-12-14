interface Book{
    id:number
    title:string
    author:string
}
export default Book
function BookA({id, title, author}:Book){
    return(
        <div>
            <h3>book name:{title}</h3>
            <h3>author name:{author}</h3>
        </div>
    )
}
export default BookA