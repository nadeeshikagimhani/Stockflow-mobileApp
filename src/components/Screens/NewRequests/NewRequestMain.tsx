import { useEffect, useMemo, useState } from "react";
import { useWarehouseAPI } from "@/api/WarehouseAPI";
import { useProductAPI } from "@/api/ProductAPI";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Picker } from "@/components/ui/picker";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import { Warehouses } from "@/types/Warehouses";
import { Plus, SaveCheck } from "lucide-react-native";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { useAppDispatch, useAppSelecter } from "@/redux/store";
import { setAllProducts } from "@/redux/slices/ProductSlice";
import AddItemPanel from "./AddItemPanel";

const NewRequestMain = () => {

  const dispatch = useAppDispatch();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const border = useColor('border')

  const { fetchWarehouses } = useWarehouseAPI();
  const { fetchProducts } = useProductAPI();
  const [ warehouses, setWarehouses ] = useState<Warehouses[]>();
  const [ selectedWarehouseCode, setSelectedWarehouseCode ] = useState<string>('');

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
  , [warehouses])
  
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
          <Text key={pr.id}>
            {allProducts.find(p => p.id == pr.id)?.name + "  ---->  " + pr.qty}
          </Text>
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
    <Input type="textarea" placeholder="Add any information relevant to this stock request" />
    <Button variant="success" icon={SaveCheck}>Save</Button>
    </View>
  )
}

export default NewRequestMain