import { BASE_URL } from "@/constants/apit";
import { useAuth } from "@clerk/expo"

export interface NewStockRequest { 
  warehouseCode: string,
  products: { productId: number, quantity: number}[],
  // route?: string, 
  plannedDate?: string, 
  note?: string 
}

export interface PastStockRequests {
  id: number,
  note: string,
  plannedDate: string,
  requestedAt: string,
  decidedBy: {
    id: number;
    name: string;
  } | null,
  products:
  {
    available: number,
    name: string,
    productId: number,
    requested: number,
    sku: string
  }[],
  status: string,
  runStatus: string,
  run: {
    id: number;
    status: string;
  } | null,
  warehouse: {
    name: string,
    code: string,
  }
}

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

  const saveNewStockRequest = async (data:NewStockRequest) => {
    const token = await getToken();
    const res = await fetch(BASE_URL+'fdo/stock-requests',
      {
        method: 'POST',
        headers:{
          Authorization: `Bearer ${token}`,
          'Content-type': "application/json", 
        },
        body: JSON.stringify(data)
      }
    )
    if(!res.ok){
      throw new Error("server side error " + res.status)
    }
    return res.json();
  }

  const fetchPastStockRequests = async ()=>{
    const token = await getToken();
    const res = await fetch(BASE_URL+"fdo/stock-requests", {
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

  const fetchStockRequest = async (id:string)=>{
    const token = await getToken();
    const res = await fetch(BASE_URL+"fdo/stock-requests/"+id, {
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
    fetchStockSummary,
    saveNewStockRequest,
    fetchPastStockRequests,
    fetchStockRequest
  }
}