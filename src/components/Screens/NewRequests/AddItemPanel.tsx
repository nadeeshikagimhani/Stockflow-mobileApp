import { PopoverBody, PopoverClose, PopoverContent, PopoverFooter, PopoverHeader } from '@/components/ui/popover'
import { Text } from '@/components/ui/text'
import { View } from '@/components/ui/view'
import { useAppDispatch, useAppSelecter } from '@/redux/store'
import { Picker } from '@/components/ui/picker'
import { useEffect, useState } from 'react'
import { useWarehouseAPI } from '@/api/WarehouseAPI'
import { WarehouseProduct } from '@/types/WarehouseProduct'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { setAddedProducts } from '@/redux/slices/ProductSlice'
import { MarginTop } from 'lucide-react-native'

type Props = {
  warehouseId:string
}

const AddItemPanel = ({warehouseId}:Props) => {

  const allProducts = useAppSelecter((state)=> state.Product.allProducts);
  const addedProducts = useAppSelecter((state)=> state.Product.addedProducts);

  const dispatch = useAppDispatch();

  const [ selectedProductId, setSelectedProductId ] = useState('');
  const [ warehouseStock, setWarehouseStock ] = useState<WarehouseProduct[]>([]);
  const [ requestedQty, setRequestedQty ] = useState('');

  const {fetchWarehouseStock} = useWarehouseAPI();

  useEffect(()=>{
    fetchWarehouseStock(warehouseId).then(data => {
      console.log('data', data)
      setWarehouseStock(data);
    })
  },[])

  const warehouseProduct = warehouseStock.find(pr => String(pr.productId) === selectedProductId)


  const addItem = () => {

    dispatch(setAddedProducts(
      [
        ...addedProducts,
        ...[{ id: selectedProductId, qty: parseInt(requestedQty) }]
      ]
    ))

  }

  return (
    <PopoverContent maxWidth={320} side='bottom'>
        <PopoverHeader>
          <Text variant='title'>Add Products</Text>
        </PopoverHeader>
        <PopoverBody>
          <View style={{ gap: 16, width: 280 }}>
            <View>
              <Text style={{ marginBottom: 8, fontWeight: '500' }}>Product</Text>
              <Picker
                  style={{ marginBottom: 10}}
                  options={allProducts.map(index => (
                    {
                      label: index.name,
                      value: index.id+""
                    }
                  ))}
                  value={selectedProductId}
                  onValueChange={setSelectedProductId}
                  placeholder='Select the Product'
                />
                <Text style={{ marginBottom: 8, fontWeight: '500' }}>Ava Qyt : {warehouseProduct?.available}</Text>
                <Text style={{ marginBottom: 8, fontWeight: '500' }}>SKU : {warehouseProduct?.sku}</Text>
                <View>
                  <Input
                  value={requestedQty}
                  onChangeText={setRequestedQty}
                  placeholder='Request Qty'
                  />
                </View>
                <View style={{ marginTop: 10 }}>
                  <Button onPress={addItem}>Add</Button>
                </View>
            </View>
          </View>
        </PopoverBody>
      </PopoverContent>
  )
}

export default AddItemPanel