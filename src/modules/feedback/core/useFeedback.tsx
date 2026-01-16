import { useAlert } from "../alert";
import { useLoading } from "../loading";
import { useModal } from "../modal";
import { useToast } from "../toast";

export function useFeedback() {
  return {
    toast: useToast(),
    modal: useModal(),
    alert: useAlert(),
    loading: useLoading(),
  };
}
