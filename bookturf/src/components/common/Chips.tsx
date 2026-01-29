import { View, Text } from 'react-native'
import React from 'react'

export default function Chips({a}: {a:string}) {
  return (
    <View className="flex-row items-center bg-gray-100 px-3 py-2 rounded-full mr-3 mb-3">
          <Text className="text-gray-800">{a}</Text>
    </View>
  )
}