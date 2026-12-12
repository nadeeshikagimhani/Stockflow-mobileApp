import { BASE_URL } from "@/constants/apit";
import { useAuth } from "@clerk/expo"

export const useProductAPI = ()=>{
  const {getToken} = useAuth();
  const fetchProducts = async ()=>{
    const token = await getToken();
    const res = await fetch(BASE_URL+"products", {
      method: 'GET',
      headers:{
        Authorization: `Bearer ${token}` 
      }
    })
    if(!res.ok){
      throw new Error("server side error " + res.status)
    }
    return res.json();
  }
  return{
    fetchProducts
  }
}