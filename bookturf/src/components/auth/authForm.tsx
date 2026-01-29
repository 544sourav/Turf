import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  ActivityIndicator,
} from "react-native";

type Field = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: any;
};

type AuthFormProps = {
  headerimage?: string;
  title: string;
  subtitle?: string;
  fields: Field[];
  buttonText: string;
  loading?: boolean;
  onSubmit: () => void;
};

export default function AuthForm({
  headerimage,
  title,
  subtitle,
  fields,
  buttonText,
  loading = false,
  onSubmit,
}: AuthFormProps) {
  return (
    <View className="px-6">
      <Image
        source={{ uri: headerimage || "https://booktruf.com/assets/logo.png" }}
        className="w-28 h-28 self-center mb-6"
        resizeMode="contain"
      />

      <Text className="text-3xl font-bold text-center mb-2">{title}</Text>

      {subtitle && (
        <Text className="text-center text-gray-500 mb-8">{subtitle}</Text>
      )}

      {fields.map((field, index) => (
        <View key={index} className="mb-4">
          <Text className="text-gray-600 mb-1">{field.label}</Text>
          <TextInput
            placeholder={field.placeholder}
            value={field.value}
            onChangeText={field.onChangeText}
            secureTextEntry={field.secureTextEntry}
            keyboardType={field.keyboardType}
            autoCapitalize="none"
            className="border border-gray-300 rounded-xl px-4 py-3 text-gray-800"
          />
        </View>
      ))}

      <Pressable
        onPress={onSubmit}
        disabled={loading}
        className={`py-4 rounded-xl mt-4 ${
          loading ? "bg-gray-400" : "bg-black"
        }`}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white text-center text-lg font-semibold">
            {buttonText}
          </Text>
        )}
      </Pressable>
    </View>
  );
}
