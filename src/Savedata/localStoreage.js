import { toast } from "react-toastify";

export const saveDataStoreage=(list)=>{
    const saveData = JSON.parse(localStorage.getItem("read")) || [];
        const getSave = saveData.find(item => item.bookId === list.bookId);
        if(getSave){
              toast("Already Read");
        }
        else{
            saveData.push(list);
            localStorage.setItem("read", JSON.stringify(saveData));
            toast("Read Successfully");
        }
}

export const getDataFromLocal=()=>{
    const getDefaultData = JSON.parse(localStorage.getItem("read")) || [];
    return getDefaultData;
}

// ------------------------------------------------------------------------------

