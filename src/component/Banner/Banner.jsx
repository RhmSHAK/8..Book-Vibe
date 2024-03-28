import { Link } from "react-router-dom";


const Banner = () => {
    return (
        <div className="hero rounded-3xl w-[1190px] h-[550px] bg-base-200 ">
  <div className="hero-content flex-col gap-64 lg:flex-row-reverse mx-20">
    <img  src="https://i.ibb.co/HDMhBC4/banner-pic.jpg" className="max-w-xs  rounded-lg shadow-2xl" />
    <div>
      <h1 className="text-5xl font-bold py-6">Books to freshen <br /> up your bookshelf</h1>
      {/* <p className="py-6">Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In deleniti eaque aut repudiandae et a id nisi.</p> */}
      <Link to="/listed">
      <button className="btn btn-success text-white">View The List</button>
      </Link>
    </div>
  </div>
</div>
    );
};

export default Banner;