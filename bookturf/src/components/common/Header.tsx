import { View, Text } from 'react-native'
import React from 'react'

export default function Header({heading}: {heading: string}) {
  return (
    <View className='w-full  items-center justify-center py-4 border-b  border-gray-300'>
      <Text className='font-bold text-lg'>{heading}</Text>
    </View>
  )
}