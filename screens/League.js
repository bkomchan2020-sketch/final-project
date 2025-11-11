import {  View,Text, Pressable,StyleSheet } from "react-native";

export default function LeagueScreen({ navigation }) {
 return (
   <View style={styles.container}>
     <View style={styles.grid}>
       <View style={styles.item}>
         <Pressable title="Premier League" style={styles.circle}
           onPress={() => navigation.navigate("PL")}>
           <Text style={styles.circleText}>Premier League</Text>
         </Pressable>
       </View>
   
       <View style={styles.item}>
         <Pressable title="Ligue1" style={styles.circle}
           onPress={() => navigation.navigate("L1")}>
           <Text style={styles.circleText}>Ligue1</Text>
         </Pressable>
       </View>
   
       <View style={styles.item}>
         <Pressable title="SerieA" style={styles.circle}
           onPress={() => navigation.navigate("SerieA")}>
           <Text style={styles.circleText}>Lessons</Text>
         </Pressable>
       </View>
    
       <View style={styles.item}>
         <Pressable title="LaLiga" style={styles.circle}
           onPress={() => navigation.navigate("Laliga")}>
           <Text style={styles.circleText}>LaLiga</Text>
         </Pressable>
       </View>
     </View>
   </View>
 );
}


const styles = StyleSheet.create({
 container: { flex: 1, padding: 16, backgroundColor: "#9090" },
 grid: {
   flexDirection: "row",
   flexWrap: "wrap",
   justifyContent: "space-between",
 },
 item: {
   width: "46%",            
   alignItems: "center",
   marginVertical: 12,
 },
 circle: {
   width: 96,
   height: 96,
   borderRadius: 48,
   backgroundColor: "#2f6fed",
   alignItems: "center",
   justifyContent: "center",
   elevation: 3,
   shadowColor: "#000",
   shadowOpacity: 0.15,
   shadowRadius: 4,
   shadowOffset: { width: 0, height: 2 },
 },
 circleText: { fontSize: 12, fontWeight: "700", color: "#fff" },
});
