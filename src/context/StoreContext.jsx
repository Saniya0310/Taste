import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext=createContext(null)
const StoreContextProvider=(props)=>{
const [cartItem, setItem] = useState({});

const addToCart = (itemId) => {
    if (!cartItem[itemId]) {
        setItem((prev) => ({ ...prev, [itemId]: 1 }));
    }
    else{
        setItem((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    }
};
const removeFromCart = (itemId) => {
  setItem(prev => {
    const newCart = { ...prev };
    if (newCart[itemId] > 1) {
      newCart[itemId] -= 1;
    } else {
      delete newCart[itemId];  // Remove the item completely if quantity <= 1
    }
    return newCart;
  });
};


const getTotal=()=>{
let total=0;
for(const item in cartItem){
   if(cartItem[item]>0){
      let ItemInfo=food_list.find((product)=>product._id===item);
      total+=ItemInfo.price*cartItem[item];
     }

  }
  return total;
}
const contextValue = {
    food_list,
    cartItem,
    addToCart,
    removeFromCart,
    setItem,
    getTotal
};

return (
    <StoreContext.Provider value={contextValue}>
        {props.children}
    </StoreContext.Provider>
);
}
export default StoreContextProvider;