import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import {  useEffect, useState } from "react";
import { getDataFromLocal } from '../../Savedata/localStoreage';
import { getDataFromLocalWish } from '../../local/local';
import Wishs from '../Wishs/Wishs';
import Card from '../Card/Card';





const AddBookList = () => {

     const [tabIndex, setTabIndex] = useState(0);


    const[listed,setListed]=useState([]);


    const [displayJobs, setDisplayJobs] = useState([]);
      //console.log(displayJobs);


    const handlerJobs = (sort) =>{
      if(sort === 'rat'){
        //console.log('thik ase')
        const   ratingJob = listed.slice().sort((a,b)=> b.rating - a.rating);
        //const ratingJob = listed.filter(job => job.rating === 4.5);
        console.log(ratingJob)
        setDisplayJobs(ratingJob);
      }
      else if(sort === 'page'){

        const pageDigit = listed.slice().sort((a,b) => b.totalPages - a.totalPages);
        setDisplayJobs(pageDigit);

      }
      else if(sort === 'year'){

        const yearDigit = listed.slice().sort((a,b) => b.yearOfPublishing - a.yearOfPublishing);
        setDisplayJobs(yearDigit);

      }
    }

    //console.log(listed);
    useEffect(()=>{
        const data = getDataFromLocal();
        //console.log(data)
        setListed(data);
        setDisplayJobs(data);
    },[])

    // -------------------------------------------------------
    
    

    const [wish,setWish] =  useState([]);
             //console.log(wish);

    useEffect(()=>{
         const value = getDataFromLocalWish();
         //console.log(value);
         setWish(value);
        
    },[])
    

    return (
          <div className='mt-16 space-y-14'>
            <h1 className=" grid w-[1190px] h-[80px] text-3xl text-center font-bold border-2 items-center rounded-xl bg-base-200">Books</h1>

            
          <div className='text-center '>
            <details className="dropdown  ">
                       <summary className="m-1 btn btn-success">open or close</summary>
                       <ul className="p-2 shadow menu dropdown-content z-[1] bg-base-100 rounded-box w-52">
                         <li onClick={()=> handlerJobs('rat')}><a>Rating</a></li>
                        <li  onClick={()=> handlerJobs('page')}><a>Number of pages</a></li>
                        <li onClick={()=> handlerJobs('year')}  ><a>Publisher Year</a></li>
                       </ul>
            </details>
          </div>

        <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
        <TabList >
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>
        <TabPanel>
        <div className="space-y-7 mt-5 mb-4">
            {
                displayJobs.map(li => <Card key={li.bookId} li={li}></Card>)
            }
            
        </div>
        </TabPanel>
        <TabPanel>
             <Wishs wish={wish}></Wishs>
        </TabPanel>
      </Tabs>
      </div>
    );
};

export default AddBookList;