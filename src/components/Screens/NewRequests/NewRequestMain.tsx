import { useProductAPI } from "@/api/ProductAPI";
import { useStockAPI } from "@/api/StockAPI";
import { useWarehouseAPI } from "@/api/WarehouseAPI";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Picker } from "@/components/ui/picker";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import { setAddedProducts, setAllProducts } from "@/redux/slices/ProductSlice";
import { useAppDispatch, useAppSelecter } from "@/redux/store";
import { Warehouses } from "@/types/Warehouses";
import dayjs from 'dayjs';
import {  Delete, Plus, SaveCheck } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import { Alert } from "react-native";
import AddItemPanel from "./AddItemPanel";

const NewRequestMain = () => {

  const dispatch = useAppDispatch();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [ note, setNote ] = useState<string>('');
  const border = useColor('border')

  // warehouse access
  const { fetchWarehouses } = useWarehouseAPI();
  const { fetchProducts } = useProductAPI();
  const { saveNewStockRequest } = useStockAPI();
  const [ warehouses, setWarehouses ] = useState<Warehouses[]>();
  const [ selectedWarehouseCode, setSelectedWarehouseCode ] = useState<string>('');

  const [ saving, setSaving ] = useState<boolean>(false);

  //Access data from redux
  const allProducts = useAppSelecter((state)=> state.Product.allProducts)
  const addedProducts = useAppSelecter((state)=> state.Product.addedProducts);

  useEffect(() => {
    fetchWarehouses().then(data => {
        setWarehouses(data);
      })

    fetchProducts().then(data => {
      dispatch(setAllProducts(data))
    })

  }, []);

  const WarehouseOptions = useMemo(()=>
    (warehouses) ? warehouses.map(index => (
      {
        label: index.name,
        value: index.code+""
      }
    )) : []
  , [warehouses]);

  const saveRequest = () => {
    setSaving(true);
    saveNewStockRequest({
      warehouseCode: selectedWarehouseCode,
      products: addedProducts.map( p => ({
        productId: parseInt(p.id),
        quantity: p.qty
      })),
      note,
      plannedDate: dayjs(selectedDate).format("YYYY-MM-DD")
    }).then( d => {
      setSaving(false);
      Alert.alert("Saved", "Successful");
    }).catch( e => {
      setSaving(false);
      console.log("Actual error:", e);
      console.log("Error message:", e.message);

      Alert.alert("Error", e.message || "Unsuccessful");
    })
  }

  const removeItem = (id:string) => {

    dispatch(setAddedProducts(
      [
        ...addedProducts.filter(p => p.id != id)
      ]
    ))

  }
  
  return (
    <View style={{ padding: 20, gap: 20}}>
      <Text>Warehouse *</Text>
      <Picker
      style={{ marginBottom: 10}}
      options={WarehouseOptions}
      value={selectedWarehouseCode}
      onValueChange={setSelectedWarehouseCode}
      placeholder='Select the warehouse'
    />

    <Text>Request Date *</Text>
    <DatePicker
      style={{ marginBottom: 10}}
      label='Select Date'
      value={selectedDate}
      onChange={setSelectedDate}
      placeholder='Choose a date'
     />

    <Text>Products *</Text>
      <View style={{
        borderRadius: 16,
        borderWidth: 1,
        borderColor: border,
        padding: 10}}>
        {addedProducts.length == 0 ?
        <Text>No items are added</Text>
         : addedProducts.map(pr => 
          <View key={pr.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding:5}}>
            <Text>
            {allProducts.find(p => p.id == pr.id)?.name + "  ---->  " + pr.qty}
            </Text>
            <Button icon={Delete} onPress={()=> {removeItem(pr.id)}} size="sm"/>
          </View>
      )}
      </View>

      {
        selectedWarehouseCode &&
        <Popover>
        <PopoverTrigger asChild>
          <Button style={{ marginBottom: 10}} icon={Plus}>Add</Button>
        </PopoverTrigger>
        <AddItemPanel warehouseId={selectedWarehouseCode}/>
      </Popover>
      }

    
    <Text>Note</Text>
    <Input type="textarea" onChangeText={setNote} placeholder="Add any information relevant to this stock request" />

    <Button 
      variant="success" 
      icon={SaveCheck} 
      onPress={saveRequest}
      disabled={saving}
      loading={saving}>
        Save
    </Button>
    </View>
  )
}

export default NewRequestMain