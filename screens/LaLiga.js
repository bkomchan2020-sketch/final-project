import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import TabTable from "./Laliga-Table";
import TabMatch from "./Laliga-Match";

const Tabs = createBottomTabNavigator();

const LaLigaScreen = ()=> {
 return (
   <Tabs.Navigator
     initialRouteName="General"
     screenOptions={({ route }) => ({
       headerShown: false,                 
       tabBarActiveTintColor: "#2f6fed",   
       tabBarInactiveTintColor: "#999",    
       tabBarIcon: ({ focused, color, size }) => {
         const iconMap = {
           General: focused ? "Table" : "table-outline",
           Courses: focused ? "Match" : "match-outline",
         };
         return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
       },
     })}
   >
     <Tabs.Screen name="Table" component={TabTable} />
     <Tabs.Screen name="Match" component={TabMatch} />
   </Tabs.Navigator>
 );
}
export default LaLigaScreen;
