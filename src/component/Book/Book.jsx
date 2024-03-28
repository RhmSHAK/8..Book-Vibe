import { Link } from "react-router-dom";
import { MdOutlineStarRate } from "react-icons/md";
import Tag from "../Tag/Tag";


const Book = ({book}) => {
    const{bookId,image,tags,bookName,author,category,rating}= book;
    return (
       <Link to={`/${bookId}`}>
       
       <div className="card w-96 bg-base-100 shadow-xl space-y-4">
           <figure><img className="w-[330px] h-[220px] mt-3 rounded-xl" src={image} alt="Shoes" /></figure>
             <div className="card-body space-y-4">
                <div className="flex ">
                   {
                    tags.map((tag,index) => <Tag key={index} tag={tag} ></Tag>)
                   }
               </div>
             <h2 className="card-title text-2xl font-extrabold">{bookName}</h2>
             <p className="text- font-normal">By: {author}</p>

    <hr />

    <div className="flex justify-end ">
        <p className="text-xl font-normal">{category}</p>
        <p className="text-xl font-normal flex gap-2">{rating} <MdOutlineStarRate className="mt-1 " /></p>
    </div>
    
  </div>
</div>
       
       </Link>
    );
};

export default Book;