import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import Icon from 'react-native-vector-icons/FontAwesome';


const _layout = () => {
  return (
    <Tabs>
        <Tabs.Screen
        name='index'
        options={{headerShown: false,
             title: 'Home',
            tabBarIcon: ({size, color}) => (
                <Icon name="home" size={size} color={color} />
            )
            
            }}
        
        
        />
        <Tabs.Screen 
        name='search'
        options={{headerShown: false,
             title: 'Search',
            tabBarIcon: ({size, color})=>(
                <Icon name="search" size={size} color={color} />
            )
            }}
        
        />
        <Tabs.Screen
        name='saved'
        options={{headerShown: false,
             title: 'Saved',
            tabBarIcon: ({size, color})=>(
                <Icon name="bookmark" size={size} color={color} />
            )}}
        
        />
        <Tabs.Screen
        name='profile'
        options={{headerShown: false,
            title: 'Profile',
            tabBarIcon: ({size, color})=>(
                <Icon name="user" size={size} color={color} />
            )
        }}
        
        />
    </Tabs>
  )
}

export default _layout