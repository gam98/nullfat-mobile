import Toast, {
  BaseToast,
  ErrorToast,
  ToastConfig,
} from "react-native-toast-message";

import { darkTheme } from "@/theme/colors";

export const toastConfig: ToastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: darkTheme.status.success,
        backgroundColor: darkTheme.background.card,
      }}
      text1Style={{
        color: darkTheme.text.primary,
        fontSize: 15,
        fontWeight: "600",
      }}
      text2Style={{
        color: darkTheme.text.secondary,
        fontSize: 13,
      }}
    />
  ),

  error: (props) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftColor: darkTheme.status.error,
        backgroundColor: darkTheme.background.card,
      }}
      text1Style={{
        color: darkTheme.text.primary,
        fontSize: 15,
        fontWeight: "600",
      }}
      text2Style={{
        color: darkTheme.text.secondary,
        fontSize: 13,
      }}
    />
  ),

  info: (props) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: darkTheme.brand.primary,
        backgroundColor: darkTheme.background.card,
      }}
      text1Style={{
        color: darkTheme.text.primary,
        fontSize: 15,
        fontWeight: "600",
      }}
      text2Style={{
        color: darkTheme.text.secondary,
        fontSize: 13,
      }}
    />
  ),
};

export { Toast };
