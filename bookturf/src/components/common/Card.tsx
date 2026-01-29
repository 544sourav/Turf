import { View, Text } from 'react-native'
import React from 'react'

export default function Card({ children }: { children: React.ReactNode }) {
  return (
     <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-5">
        {children}
      </View>
  )
}