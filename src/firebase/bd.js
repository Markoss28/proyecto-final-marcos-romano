import { getFirestore, collection, getDocs } from "firebase/firestore";
import {app} from './config'

const db = getFirestore(app);

export const getItems = async () => {

  const querySnapshot = await getDocs(collection(db, "productos"));
  const productos = []
  
  querySnapshot.forEach((doc) => {
    productos.push({...doc.data(), id: doc.id})
    
});
return productos

}