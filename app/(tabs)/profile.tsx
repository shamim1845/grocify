import { ClerkLoaded } from "@clerk/expo";
import { UserProfileView } from "@clerk/expo/native";
import { useIsFocused } from "@react-navigation/native";

export default function ProfileScreen() {
  const isFocused = useIsFocused();

  //   const { isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
  //   const router = useRouter();

  //   useEffect(() => {
  //     if (!isSignedIn) {
  //       router.replace("/(auth)/sign-in");
  //     }
  //   }, [isSignedIn]);

  if (!isFocused) {
    return null;
  }

  return (
    <ClerkLoaded>
      <UserProfileView style={{ flex: 1 }} />
    </ClerkLoaded>
  );
}
