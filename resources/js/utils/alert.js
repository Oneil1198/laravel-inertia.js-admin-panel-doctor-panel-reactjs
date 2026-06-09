import Swal from "sweetalert2";

/**
 * Success Alert
 */
export const successAlert = (title = "Success", text = "") => {
  return Swal.fire({
    title,
    text,
    icon: "success",
    confirmButtonText: "OK",
  });
};

/**
 * Error Alert
 */
export const errorAlert = (title = "Error", text = "") => {
  return Swal.fire({
    title,
    text,
    icon: "error",
    confirmButtonText: "OK",
  });
};

/**
 * Confirm Dialog
 */
export const confirmAlert = async ({
  title = "Are you sure?",
  text = "",
  confirmText = "Yes",
  cancelText = "Cancel",
}) => {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
  });

  return result.isConfirmed;
};
