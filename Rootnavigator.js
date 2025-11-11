import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LeagueScreen from "./screens/League";
import PLScreen from "./screens/PL";
import L1Screen from "./screens/L1";
import LaLigaScreen from "./screens/LaLiga";
import SerieAScreen from "./screens/SerieA"

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
 return (
   <Stack.Navigator
     initialRouteName="League"
     screenOptions={{ headerTitleAlign: "center" }}
   >
     <Stack.Screen name="League" component={LeagueScreen} options={{ title: "League" }}/>
     <Stack.Screen name="PremierLeague" component={PLScreen} options={{ title: "PremierLeague" }}/>
     <Stack.Screen name="Ligue1" component={L1Screen} options={{ title: "Ligue1" }}/>
     <Stack.Screen name="LaLiga" component={LaLigaScreen} options={{ title: "LaLiga" }}/>
     <Stack.Screen name="SerieA" component={SerieAScreen} options={{ title: "SerieA" }}/>
   </Stack.Navigator>
 );
}
