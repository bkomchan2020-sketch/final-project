import { createTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import TabGeneral from "./Me-General";
import TabCourses from "./Me-Course";
import TabSocial from "./Me-Social";

//const Tabs = createTopTabNavigator();
const Tabs = createBottomTabNavigator();

const TabMainScreen = ()=> {
 return (
   <Tabs.Navigator
     initialRouteName="General"
     screenOptions={({ route }) => ({
       headerShown: false,                 // ไม่ต้องมีหัวข้อบนสุดในแต่ละแท็บ
       tabBarActiveTintColor: "#2f6fed",   // สีตอนเลือก
       tabBarInactiveTintColor: "#999",    // สีตอนยังไม่เลือก
       tabBarIcon: ({ focused, color, size }) => {
         const iconMap = {
           General: focused ? "person" : "person-outline",
           Courses: focused ? "book" : "book-outline",
           Social:  focused ? "chatbubbles" : "chatbubbles-outline",
         };
         return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
       },
     })}
   >
     <Tabs.Screen name="General" component={TabGeneral} />
     <Tabs.Screen name="Courses" component={TabCourses} />
     <Tabs.Screen name="Social" component={TabSocial} />
   </Tabs.Navigator>
 );
}
export default TabMainScreen;
