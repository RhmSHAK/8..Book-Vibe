import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid } from 'recharts';
const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];



const getPath = (x, y, width, height) => {
    return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
    ${x + width / 2}, ${y}
    C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
    Z`;
  };
  
  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
  
    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };

const PageToRead = () => {
    const [pages,setPage]= useState([]);

    useEffect(()=>{
        // fetch('card_data.json')
        // .then(res => res.json())
        // .then(data=> setPage(data))

        axios.get('card_data.json')
        .then(data=> {
            const pageData = data.data;
            const phoneFakeData = pageData.map(page =>{
                const obj ={
                    name: page.bookName,
                    totalPage: page.totalPages
                }
                return obj;
            })
            console.log(phoneFakeData)
            setPage(phoneFakeData)
        })
    },[])
    return (
        <div className=" mt-16 bg-base-200">
            {/* <h1 className="text-5xl">page: {pages.length}</h1> */}

            <BarChart
      width={1150}
      height={400}
      data={pages}
      margin={{
        top: 20,
        right: 30,
        left: 20,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Bar dataKey="totalPage" fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}>
        {pages.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={colors[index % 20]} />
        ))}
      </Bar>
    </BarChart>
            
        </div>
    );
};

export default PageToRead;