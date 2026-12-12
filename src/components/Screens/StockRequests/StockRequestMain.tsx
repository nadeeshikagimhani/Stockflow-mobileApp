import { View } from '@/components/ui/view';
import OverviewCard from './OverviewCard'
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Plus, HistoryIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useStockAPI } from '@/api/StockAPI';
import { StockSummary } from '@/types/StockSummary';
import { ActivityIndicator } from 'react-native';

const StockRequestMain = () => {

  const router = useRouter();

  const gotoNewRequest = useCallback(()=> {
    router.push('/NewRequest')
  }, []);

  const gotoPastequests = useCallback(()=> {
    router.push('/PastRequests')
  }, []);

  const { fetchStockSummary } = useStockAPI();
  const [ summary, setSummary ] = useState<StockSummary>({
    activeProducts: "",
    remainingStock: "",
    stockVariance: "",
    withFdos: "",
  });

  useEffect(() => {
    fetchStockSummary().then(data => {
      setSummary(data.totals)
    }).catch(err => {
      console.log("error ", err)
    })
  }, [])

  const cardDetails = (summary) ? 
  [
    {
      title: "Active Products",
      value: summary?.activeProducts,
      description: "Unique SKDS tracked from last month"
    },
    {
      title: "Remaining Stock",
      value: summary?.remainingStock,
      description: "Unique SKDS tracked from last month"
    },
    {
      title: "With FDOs",
      value: summary?.withFdos,
      description: "Unique SKDS tracked from last month"
    },
    {
      title: "Variance",
      value: summary?.stockVariance,
      description: "Unique SKDS tracked from last month"
    }
  ] : [];
  
  return (
    <View style={{ flex: 1, padding: 20}}>
      {/* Cards */}
      <View style={{ gap: 20, flexDirection: 'row', flexWrap: 'wrap'}}>

        {
         (cardDetails.length === 0) ?
         <ActivityIndicator size={30}/>
         :
         cardDetails.map((index) => (
          <OverviewCard key={index.title} {...index}/>
        ))
        }

      </View>

      {/* Bottom part */}
      <View style={{ marginTop: 50, gap: 10}}>

        <Text variant='heading'>
          Stock Requests
        </Text>
        <Text style={{ color: '#B1B1B1', marginBottom: 20}} variant='subtitle'>
          Request from a warehouse and track approval status.
        </Text>
        
        <Button 
          icon={Plus} variant='success'
          onPress={gotoNewRequest}>
            New Request
        </Button>

        <Button
        icon={HistoryIcon} variant='outline'
        onPress={gotoPastequests}>
          Past Requests
        </Button>

      </View>
    </View>
  )
}

export default StockRequestMain