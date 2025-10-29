import { View, Text } from 'react-native'
import Icon from 'react-native-vector-icons/FontAwesome';
import React from 'react'

const Logo = ({ size=42, color='#10B981', label="MovieBug"}) => {
  return (
    <View className='flex-1 justify-center items-center p-4'> 
      <Icon className='mr-3' name='film' size={size} color={color}></Icon>
      <Text className='font-bold text-2xl text-yellow-400'>movieBug</Text>
    </View>
  )
}

export default Logo