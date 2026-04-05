import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth({ treatPendingAsSignedOut: false });

  console.log("Auth Routes LayOut : ", { isSignedIn, isLoaded });

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href={"/"} />;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#F08D39",
        },
      }}
    />
  );
}
