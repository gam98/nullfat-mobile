import Toast from "react-native-toast-message";

type ToastType = "success" | "error" | "info";

interface ShowToastOptions {
  type?: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

export function useToast() {
  const show = ({
    type = "info",
    title,
    message,
    duration = 4000,
  }: ShowToastOptions) => {
    Toast.show({
      type,
      text1: title,
      text2: message,
      visibilityTime: duration,
      autoHide: true,
      position: "bottom",
      bottomOffset: 50,
    });
  };

  const success = (title: string, message?: string) => {
    show({ type: "success", title, message });
  };

  const error = (title: string, message?: string) => {
    show({ type: "error", title, message });
  };

  const info = (title: string, message?: string) => {
    show({ type: "info", title, message });
  };

  const hide = () => {
    Toast.hide();
  };

  return {
    show,
    success,
    error,
    info,
    hide,
  };
}
