import { BASE_URL } from "@/constants/apit";
import { useAuth } from "@clerk/expo"

export interface ActiveDistribution {
  id: string,
  status: string,
  requestId:string,
  warehouse: {
    name: string
  },
  metrics:{
    collectedUnits: number,
    deliveredUnits: number,
    remainingUnits: number,
    deliveryVisits: number
  },
  collectedAt: string,
  route: string

}

export const useDistributionAPI = ()=>{
  const {getToken} = useAuth();
  const getActiveDistributionRun = async ()=>{
    const token = await getToken();
    const res = await fetch(BASE_URL+"fdo/distribution-runs/active", {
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
    getActiveDistributionRun
  }
}