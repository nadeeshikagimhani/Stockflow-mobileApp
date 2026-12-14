import { ActiveDistribution, useDistributionAPI } from "@/api/DistributionAPI";
import StatusBadge from "@/components/common/StatusBadge";
import DistributionNumberCard from "@/components/ui/DistributionNumberCard";
import { ScrollView } from "@/components/ui/scroll-view";
import { Text } from "@/components/ui/text"
import { View } from "@/components/ui/view"
import { useColor } from "@/hooks/useColor";
import { Plus, Truck } from "lucide-react-native";
import { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native";
import dayjs from 'dayjs';
import { useStockAPI } from "@/api/StockAPI";

const DistributionsMain = () => {

  const bg = useColor('card');

  const {getActiveDistributionRun} = useDistributionAPI();
  const {fetchStockRequest} = useStockAPI();

  const [ currentDisribution, setCurrentDistribution ] = useState<ActiveDistribution>();
  const [ issuedDate, setIssuedDate ] = useState<string>();
 
  useEffect(() => {
    getActiveDistributionRun().then(data => {
      console.log('distribution data :', data)
      setCurrentDistribution(data);
      fetchStockRequest(data.requestId).then(dt => {
        setIssuedDate(dayjs(dt.requestedAt).format("YYYY MMM DD"))
      })
    })
  },[])


  return (
    <ScrollView>

    <View style={{ padding:20}}>
      <Text variant='heading'>Distributions</Text>
      <Text style={{ color: '#9B9B9B', fontSize: 17, lineHeight:25, marginTop: 5}}>Manage your active distribution run, records deliveris submit returns.</Text>

      {/* card details */}
      <View
      style={{ 
        borderWidth:1, 
        borderColor: "#434343",
        borderRadius: 10,
        backgroundColor: bg,
        marginTop: 20,
        }}>

          {/* icon with details */}

          <View style={{ flexDirection: 'row', padding:20, gap:10, borderBottomWidth:1, borderColor: "#434343"}}>
            <View
            style={{ 
              width:70, 
              height:70, 
              backgroundColor: '#7C4000', 
              alignItems: 'center', 
              justifyContent: 'center',
              borderRadius: 10}}>
              <Truck size={50} color={'#EB8A35'}/>
            </View>

            <View>
              <View style={{ flexDirection:'row', gap: 10, alignItems: 'center', flexWrap: 'wrap',}}>
                <Text style={{ fontSize:25, fontWeight:800}}>RUN-{currentDisribution?.id}</Text>

                <Text>
                    <StatusBadge ShowStatus={currentDisribution?.status ?? "no status"}/>
                </Text>
              </View>
              <View style={{ width: '90%' }}>
                <Text style={{ fontSize:17, color:'#CBCBCB'}}>Request : REQ-{currentDisribution?.requestId} - {currentDisribution?.warehouse.name}</Text>
              </View>
            </View>
          </View>

           {/* Details with numbers */}

          <View style={{ flexDirection: 'row'}}>
            <DistributionNumberCard title="Collected" number={currentDisribution?.metrics.collectedUnits ?? 0} borderRight borderBottom />
            <DistributionNumberCard title="Delivered" number={currentDisribution?.metrics.deliveredUnits ?? 0} borderRight={false} borderBottom/>
          </View>

          <View style={{ flexDirection: 'row'}}>
            <DistributionNumberCard title="Remaining" number={currentDisribution?.metrics.remainingUnits ?? 0} borderRight borderBottom={false}/>
            <DistributionNumberCard title="Outlets Visited" number={currentDisribution?.metrics.deliveryVisits ?? 0} borderRight={false} borderBottom={false}/>
          </View>

           {/* bottom details */}

           <View style={{ padding:20, gap:5, borderTopWidth:1, borderColor: "#434343"}}>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={{ color: 'gray'}}>Issued</Text>
              <Text>{issuedDate}</Text>
             </View>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={{ color: 'gray'}}>Collected</Text>
              <Text>{dayjs(currentDisribution?.collectedAt).format("YYYY MMM DD, hh:mm")}</Text>
             </View>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={{ color: 'gray'}}>Route</Text>
              <Text>{currentDisribution?.route}</Text>
             </View>
           </View>
            
      </View>

      {/* Call to action */}
      <View style={{ 
        borderWidth:1, 
        borderColor: "#FEAD00",
        borderRadius: 10,
        backgroundColor: bg,
        marginTop: 20,
        padding:20,
        marginBottom:20
      }}>

        <Text style={{ fontSize: 22, fontWeight:700}}>Ready to deliver to an outlet?</Text>
        <Text style={{ color: '#9B9B9B', fontSize: 17, lineHeight:25, marginTop: 5}}>Record each outlet delivery as you complete it during the distribution run.</Text>

        <TouchableOpacity 
        style={{ 
          flexDirection: 'row', 
          gap: 10,
          justifyContent: 'center', 
          alignItems: 'center',
          backgroundColor: '#EB8A35',
          padding: 15,
          marginTop:20,
          borderRadius: 100,
          }}>
          <Plus color={'white'}/>
          <Text style={{ fontWeight: 700}}>Record Outlet Delivery</Text>
        </TouchableOpacity>

      </View>


    </View>

    </ScrollView>
    
  )
}

export default DistributionsMain