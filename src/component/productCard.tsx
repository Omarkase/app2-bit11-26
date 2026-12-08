import { Image, StyleSheet, Text, View } from 'react-native'

type ProductCardProps = {
    id: string,
    name: string,
    price: number,
    image: string,
    qt:string,
    type:string,
}

export default function ProductCard({id, name, price, image, qt, type}:ProductCardProps){
    return(
        
<View style={{
  flexDirection: "row",
  alignItems: "center",
  width: "95%",
  alignSelf: "center",
  backgroundColor: "#FFFFFF",
  padding: 12,
  marginVertical: 8,
  borderRadius: 15,
  elevation: 4,
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 2 },
}}>

  {/* รูปภาพสินค้า */}
  <Image
    source={{ uri: image }}
    style={{
      width: 100,
      height: 100,
      borderRadius: 12,
      resizeMode: "cover",
    }}
  />

  {/* ข้อมูลสินค้า */}
  <View style={{
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
    minWidth: 0,
  }}>

    <Text style={{
      fontSize: 17,
      fontWeight: "bold",
      color: "#222222",
      marginBottom: 6,
    }}>
      {name}
    </Text>

    <Text style={{
      fontSize: 15,
      color: "#E67E22",
      fontWeight: "bold",
      marginBottom: 4,
    }}>
      ราคา: {price}
    </Text>

    <Text style={{
      fontSize: 14,
      color: "#666666",
      marginBottom: 4,
    }}>
      จำนวน: {qt}
    </Text>

    <Text style={{
      fontSize: 14,
      color: "#666666",
    }}>
      ประเภท: {type}
    </Text>

  </View>
</View>

    )
}

const cardStyle = StyleSheet.create({
     box:{
        width:"100%",
        backgroundColor:"lightsalmon"
    }
    

})