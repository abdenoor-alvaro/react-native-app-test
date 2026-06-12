import { Text, View } from "react-native";
import {Link} from "expo-router";
import SignIn from "./sign-in";

const SignUp = () => {
  return (
    <View >
      <Text >sign up</Text>
      <Link href="/(auth)/sign-in" className="mt-4 rounded bg-blue-500 text-white p-4">
        Already have an account? Sign in
      </Link>
    </View>
  );
}

export default SignUp;