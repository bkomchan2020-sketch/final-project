import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./Rootnavigator";

export default function App() {
 return (
   <NavigationContainer>
     <RootNavigator />
   </NavigationContainer>
 );
}