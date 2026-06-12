import { Text, View } from "react-native";
import {Link} from "expo-router";

const SignIn = () => {
  return (
    <View >
      <Text >sign in</Text>
      <Link href="/(auth)/sign-up" className="mt-4 rounded bg-blue-500 text-white p-4">
        Don't have an account? Sign up
      </Link>
    </View>
  );
}

export default SignIn;