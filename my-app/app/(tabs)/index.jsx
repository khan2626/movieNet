import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View className='items-center justify-center flex-1' >
      <Text className= "text-5xl text-accent">Welcome to my app</Text>
      <Link href="/cook">cooking</Link>
    </View>
  );
}
