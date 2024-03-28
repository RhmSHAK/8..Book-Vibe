import { toast } from "react-toastify";

export const saveDataStorageWIsh=(list)=>{
    const saveDataWish = JSON.parse(localStorage.getItem("reads")) || [];
    const saveDataRead = JSON.parse(localStorage.getItem("read")) || [];
        const getSaveWish = saveDataWish.find(item => item.bookId === list.bookId);
        const getSaveRead = saveDataRead.find(item => item.bookId === list.bookId);
        if(getSaveRead || getSaveWish){
              toast("Already Read");
        }
        else{
            saveDataWish.push(list);
            localStorage.setItem("reads", JSON.stringify(saveDataWish));
            toast("Read successfully");
        }
}

export const getDataFromLocalWish=()=>{
    const getDefaultData = JSON.parse(localStorage.getItem("reads")) || [];
    return getDefaultData;
}
