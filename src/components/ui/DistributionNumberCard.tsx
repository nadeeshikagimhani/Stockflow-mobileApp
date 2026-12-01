import { Text } from "./text"
import { View } from "./view"

type DistributionDetails = {
  title: string,
  number: number,
  borderRight?: boolean;
  borderBottom?: boolean;
}

const DistributionNumberCard = ({title, number, borderRight = true, borderBottom = true} : DistributionDetails) => {
  return (
    <View style={{ 
      borderRightWidth: borderRight ? 1 : 0,
      borderBottomWidth: borderBottom ? 1 : 0, 
      borderColor: "#434343", 
      padding: 20, 
      flex: 1}}>
      <Text>{title}</Text>
      <Text style={{ fontSize: 35, fontWeight:600}}>{number}</Text>
    </View>
  )
}

export default DistributionNumberCard