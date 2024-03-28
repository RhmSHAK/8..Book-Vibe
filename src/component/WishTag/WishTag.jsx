

const WishTag = ({tag}) => {
    console.log(tag);
    return (
        <div className="flex">
                 <p className="mr-6 border w-[90px] h-[30px] text-center rounded-2xl text-green-600 bg-green-100 font-normal text-[16px]">#{tag}</p>
        </div>
    );
};

export default WishTag;