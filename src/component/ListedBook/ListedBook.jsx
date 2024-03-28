
import {  useLoaderData, useParams } from "react-router-dom";
import { ToastContainer, } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { saveDataStoreage } from "../../Savedata/localStoreage";
import { saveDataStorageWIsh } from "../../local/local";
import ListedTag from "../ListedTag/ListedTag";





const ListedBook = () => {

       const user = useLoaderData();
       const {bookId} =useParams();
       const idInt = parseInt(bookId);
       const list = user.find(list => list.bookId === idInt);

       const{image,bookName,review,author,tags,yearOfPublishing,publisher,totalPages,category,rating} = list;

       const handlerRead=()=>{
          saveDataStoreage(list);
       }

      const handlerWish=()=>{
        saveDataStorageWIsh(list);
      }
       

    return (
        <div className="hero rounded-3xl w-[1150px] h-[550px] bg mt-16 ">
        <div className="hero-content flex-col lg:flex-row-reverse mx-16 gap-16">
          
        <div className="-mt-8 space-y-3">
               <h2 className="text-4xl font-bold">{bookName}</h2>
                <p className="text-xl font-normal">By: {author}</p>
                <hr />
                <p className="text-xl font-normal">{category}</p>
                <hr />
                <p ><span className="text-xl font-extrabold mr-2">Review:</span ><span className="text-[16px] font-normal">{review}</span></p>
                <div className="flex">
                  <p><span className="text-xl font-bold mr-6">Tag: </span></p>

                  {
                    tags.map((tag,index)=> <ListedTag key={index} tag={tag}></ListedTag>)
                  }

                </div>
                <hr />
                <div className="flex">
                       
                <div className="space-y-4">
                    <p>Number of Pages: </p>
                    <p>Publisher: </p>
                    <p>Year of Publishing: </p>
                    <p>Rating:  </p>
                </div>
                  <div className="space-y-4">
                         <p className="ml-14 text-[18px] font-semibold">{totalPages}       </p>
                         <p className="ml-14 text-[18px] font-semibold">{publisher}        </p>
                         <p className="ml-14 text-[18px] font-semibold">{yearOfPublishing} </p>
                         <p className="ml-14 text-[18px] font-semibold">{rating}           </p>
                  </div> 
                    

                </div>

                <div className="">
                     
                     <button onClick={handlerRead} className="btn btn-active btn-ghost mr-4 text-black">Read</button>
                     
                     <button onClick={handlerWish} className="btn btn-active btn-accent text-white">Wishlist</button>
                </div>
         </div>

          <div>
          <img  src={image} className="w-[630px] h-[525px]  rounded-lg shadow-2xl" />
               
          </div>
        </div>
        <ToastContainer />
      </div>



        
    );
};

export default ListedBook;