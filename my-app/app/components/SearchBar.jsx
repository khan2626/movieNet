import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/FontAwesome'

const SearchBar = ({ onPress, placeholder }) => {
  return (
    <TouchableOpacity onPress={onPress} className='flex-row items-start content-start mx-5 rounded-full bg-black px-4 py-5' > 
        <Icon name='search' color='white' size='20px' />
        <TextInput
        
        placeholder={placeholder}
        placeholderTextColor="a8b5db"
        className='ml-2 text-sm flex-1'
        editable={false}

        />
      
    </TouchableOpacity>
  )
}

export default SearchBar