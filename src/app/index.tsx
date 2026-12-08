import { FlatList, StyleSheet, Text, View } from "react-native";

import products from '@/data/products.json';

import ProductCard from '@/component/productCard';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={{
        fontSize: 50,
        fontWeight: "500",
        color: "yellow"

      }}>
        preaw shop
      </Text>


      <FlatList
        // ข้อมูลมาจากไหน
        data={products}

        // คีย์หลักคืออะไร
        keyExtractor={(item) => item.id}

        // ใช้ ui หน้าตาแบบไหนแสดงผล
        renderItem={({ item }) => (
          <ProductCard
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            qt={item.qt}
            type={item.type}
          />


        )} 
        style={{width:"100%"}}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
