import { BASE_URL } from "@/constants/apit";
import { useAuth } from "@clerk/expo"

export const useStockAPI = ()=>{
  const {getToken} = useAuth();
  const fetchStockSummary = async ()=>{
    const token = await getToken();
    const res = await fetch(BASE_URL+"stock-summary", {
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
    fetchStockSummary
  }
}