import moment from "moment"

 

 export const getDateFromFireStoreTimeStampObject = (fireStoreDate) =>{
    const date = new Date(fireStoreDate.seconds * 1000)

    return moment(date).format("MMMM Do, hh:mm A")
 }