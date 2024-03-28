import { CiLocationOn } from "react-icons/ci";
import { AiOutlineTeam } from "react-icons/ai";
import { MdFindInPage } from "react-icons/md";
import CardTag from "../CardTag/CardTag";
import { Link } from "react-router-dom";

const Card = ({li}) => {
    //console.log(li)
    const{image,bookName,author,tags,yearOfPublishing,publisher,totalPages,category,rating} = li;
    return (
        <div className="w-[1170px] h-[280px] border flex rounded-2xl ">
            <div >
                <img className="w-[23opx] h-[228px] m-6 rounded-xl" src={image} alt="" />
                 
            </div>
            <div className="mt-6 mx-9 space-y-4 w-[870px] h-[230px] ">

                <h1 className="text-[24px] font-bold">{bookName}</h1>
                <p className="text-[16px] font-medium">By: {author}</p>
                <div className="flex gap-10">
                    <div className="flex">
                        <p className="text-[16px] font-bold mr-6">Tag:</p>
                        {
                            tags.map((tag,index)=> <CardTag key={index} tag={tag}></CardTag>)
                        }
                        
                    </div>
            
                    <div className="text-[16px] font-normal flex ">
                    <CiLocationOn className="mt-1 mr-2 " />Your of Publishing: {yearOfPublishing}
                    </div>
                
                </div>

                <div className="flex gap-9">
                    <p className="text-[16px] font-normal flex"><AiOutlineTeam  className="mt-1 mr-2 " />Publisher: {publisher}</p>
                    
                    <p className="text-[16px] font-normal flex"> <MdFindInPage className="mt-1 mr-2 " /> Page: {totalPages}</p>
                </div>

                <hr />

                <div className="flex ">
                   <p className=" w-[174px] h-[49px] border-2 text-center rounded-[30px] grid items-center bg-blue-300 text-blue-700 font-normal text-[17px] mr-4">Category: {category}</p>
                   <p className=" w-[174px] h-[49px] border-2 text-center rounded-[30px] grid items-center bg-orange-100 text-orange-400 font-medium text-[17px] mr-4">Rating: {rating}</p>
                   <Link><button className=" w-[174px] h-[px] rounded-[30px] btn btn-success  text-white font-semibold text-[19px]">View Details</button></Link>
               </div>

            </div>
        </div>
    );
};

export default Card;