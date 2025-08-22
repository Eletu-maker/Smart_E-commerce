import {collection, doc, getDocs} from "firebase/firestore"
import { auth, db } from "./firebase"
import { store } from "../store/store"

export const getProductData = async () =>{
    try{
        const querySnapshot = await getDocs(collection(db,"products"))
        const list = []

        querySnapshot.forEach((doc)=> list.push(doc.data()))

        return list;
    }catch(err){
            console.error("Error in fetching data", err)
    }
}



export const fetchUserOrders = async() =>{
    try{
        // 2 way to get userid
        // from global state
        const UserIdFromRedux = store.getState().userSlice.userData.uid;
        //or from firebase
        const userIdFromFirebase = auth.currentUser?.uid

        const userOrdersRef = collection(doc(db,"users",userIdFromFirebase),"orders")

        const querySnapshot = await getDocs(userOrdersRef);

        const orderList = querySnapshot.docs.map((doc) =>({
            id: doc.id,
            ...doc.data()
        }))
        return orderList
    }catch(err){
        console.error("error fetching order",err)
    }
}