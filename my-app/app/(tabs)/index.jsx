import { LogBox, ScrollView, Text, View, FlatList } from "react-native";
import { useRouter } from "expo-router";

import Logo from "../components/logo";
import SearchBar from "../components/SearchBar.jsx";
import { useFetch } from '../services/useFetch.js'
import {fetchMovies} from '../services/api.js'

export default function Index() {

  const router = useRouter()
  const { movies, loading, error } = useFetch(()=> fetchMovies({query:""}))
  console.log(movies)
  return (
    <View className='bg-primary  flex-1' >
      <ScrollView showsVerticalScrollIndicator={false} >
        <Logo/>
        <View>
          <SearchBar onPress={()=> router.push('/search')} placeholder={'Search for a movie'} />
        </View>
      </ScrollView>
      <FlatList
      data={movies}
      renderItem={({item})=>(
        <Text className="text-white">{item.title}</Text>
      )}
      />
    </View>
  );
}
