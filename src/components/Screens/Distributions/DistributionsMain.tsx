import DistributionNumberCard from "@/components/ui/DistributionNumberCard";
import { ScrollView } from "@/components/ui/scroll-view";
import { Text } from "@/components/ui/text"
import { View } from "@/components/ui/view"
import { useColor } from "@/hooks/useColor";
import { Plus, Truck } from "lucide-react-native";
import { TouchableOpacity } from "react-native";

const DistributionsMain = () => {

  const bg = useColor('card');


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
                <Text style={{ fontSize:25, fontWeight:800}}>RUN-0101</Text>

                <View
                  style={{
                    backgroundColor: '#183E0D',
                    borderColor: '#49A130',
                    borderWidth: 1,
                    paddingVertical: 6,
                    paddingHorizontal: 15,
                    borderRadius: 100,
                  }}
                >
                  <Text
                    style={{
                      color: '#94CD84',
                      fontSize: 14,
                      lineHeight: 18,
                    }}>
                      Complete
                  </Text>
                </View>
              </View>
              <View style={{ width: '90%' }}>
                <Text style={{ fontSize:17, color:'#CBCBCB'}}>Request : REQ-001 - Colombo Central Warehouse</Text>
              </View>
            </View>
          </View>

           {/* Details with numbers */}

          <View style={{ flexDirection: 'row'}}>
            <DistributionNumberCard title="Collected" number={90} borderRight borderBottom />
            <DistributionNumberCard title="Delivered" number={0} borderRight={false} borderBottom/>
          </View>

          <View style={{ flexDirection: 'row'}}>
            <DistributionNumberCard title="Collected" number={90} borderRight borderBottom={false}/>
            <DistributionNumberCard title="Delivered" number={0} borderRight={false} borderBottom={false}/>
          </View>

           {/* bottom details */}

           <View style={{ padding:20, gap:5, borderTopWidth:1, borderColor: "#434343"}}>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={{ color: 'gray'}}>Issued</Text>
              <Text>6 Aug 2026</Text>
             </View>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={{ color: 'gray'}}>Collected</Text>
              <Text>10 Aug 2026, 14:20</Text>
             </View>
             <View style={{ flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={{ color: 'gray'}}>Route</Text>
              <Text>Colombo North</Text>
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