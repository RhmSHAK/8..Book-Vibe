import { Outlet } from "react-router-dom";
import Header from "../Header/Header";


const Start = () => {
    return (
        <div>

            <div className="max-w-[1175px] mx-auto mt-4">
                <Header></Header>
                <Outlet></Outlet>
            </div>
            
        </div>
    );
};

export default Start;