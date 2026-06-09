import { useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { toast } from "react-toastify";

export default function FlashToast() {
  const { flash } = usePage().props;

  console.log('flash',flash);
  useEffect(() => {
    if (flash?.message?.success) {
      console.log('flash',flash.message.success);
      toast.success(flash.message.success);
    }

    if (flash?.error) {
      toast.error(flash.error);
    }
  }, [flash]);

  return null;
}
