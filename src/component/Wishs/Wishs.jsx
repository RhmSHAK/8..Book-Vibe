import Wish from "../Wish/Wish";


const Wishs = ({wish}) => {
    return (
        <div>
            <div className="space-y-7 mt-5 mb-4">
            {
                wish.map((lis) =>  <Wish key={lis.bookId} wish={lis}></Wish> )
            }
            
        </div>
            
        </div>
    );
};

export default Wishs;