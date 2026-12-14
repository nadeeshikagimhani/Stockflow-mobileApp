import { View } from "@/components/ui/view"
import { Text } from "@/components/ui/text"
import { useLocalSearchParams } from "expo-router"
import StatusBadge from "@/components/common/StatusBadge";
import { useColor } from "@/hooks/useColor";
import CardContainer from "@/components/ui/CardContainer";
import LabelContainer from "@/components/ui/LabelContainer";
import { useEffect, useState } from "react";
import { PastStockRequests, useStockAPI } from "@/api/StockAPI";
import dayjs from 'dayjs';

const RequestDetailsMain = () => {

  const bg = useColor('card');

  const {fetchStockRequest} = useStockAPI();

  const [ requestItem, setRequestItem ] = useState<PastStockRequests>();

  const paramsID:any = useLocalSearchParams();

  useEffect(()=>{
    if(paramsID.reqID){
      fetchStockRequest(paramsID.reqID).then(data => {
        console.log(data)
        setRequestItem(data);
      })
    }
  },[])

  if(!requestItem) 
    return 
    <Text style={{ fontSize: 25, color:'white'}}>
      Request Cannot be Found
    </Text>

  return (
    <View style={{ gap: 20, marginTop: 30}}>
      <CardContainer>

      {/* Details */}
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={{ color: 'darkorange', fontWeight: 'bold', fontSize: 25 }}>{"REQ-"+requestItem.id}</Text>
          <Text>
              <StatusBadge ShowStatus={requestItem.status}/>
          </Text>
        </View>

      </View>
     </CardContainer>

     <CardContainer>
        <LabelContainer label="Warehoue" value={requestItem.warehouse.name}/>

        <View style={{ flexDirection: 'row', marginTop: 20}}>
          <View style={{ flex: 1 }}>
            <LabelContainer label="Request Date" value={dayjs(requestItem.requestedAt).format("YYYY-MM-DD")}/>
          </View>
          <View style={{ flex: 1 }}>
            <LabelContainer label="Decision Date" value={(requestItem.plannedDate) ? dayjs(requestItem.plannedDate).format("YYYY-MM-DD") : "-"}/>
          </View>
        </View>

        <View style={{ flexDirection: 'row', marginTop: 20}}>
          <View style={{ flex: 1 }}>
            <LabelContainer label="Decided by" value={requestItem.decidedBy?.name ?? "-"}/>
          </View>
          <View style={{ flex: 1 }}>
            <LabelContainer label="Destribution Run" value={requestItem.run?.status ?? "Not assigned"}/>
          </View>
        </View>
        <View style={{ marginTop: 20}}>
        <Text style={{ fontSize: 15, color: 'gray', marginBottom: 10}}>Run Status</Text>
        <Text><StatusBadge ShowStatus={requestItem.runStatus ? requestItem.runStatus : "no status yet"}/></Text>
      </View>
     </CardContainer>

     <CardContainer>
      <LabelContainer label="Request Note" value={(requestItem.note) ? requestItem.note : "-"} valueStyle={{ fontSize: 16}}/>
     </CardContainer>

     <CardContainer>
      <Text style={{ marginBottom: 10, fontWeight: 800, borderBottomWidth: 1, borderColor: '#3E3E3E', paddingBottom: 10}}>Product List</Text>
      <View>
        {
          requestItem.products.map(pro =>
            <View key={pro.sku} style={{ marginBottom:20, flexDirection:'row', justifyContent:'space-between' }}>
              <View>
                <Text style={{ color: '#969696'}}>{pro.sku}</Text>
                <Text>{pro.name}</Text>
              </View>
              <View>
                <Text style={{ color: '#969696', fontSize: 12}}>Requested Qty</Text>
                <Text style={{ fontSize: 22, textAlign: 'right'}}>{pro.requested}</Text>
              </View>
            </View>
          )
        }
      </View>
     </CardContainer>
    </View>
  )
}

export default RequestDetailsMain