import { createContext, useContext, useState } from "react";
import storage from "../services/storage";
import { useToast } from "./ToastContext";

const InquiryContext = createContext(null);

export function InquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({});
  const toast = useToast();

  const openInquiry = (data = {}) => {
    setPrefill(data);
    setIsOpen(true);
  };
  const closeInquiry = () => setIsOpen(false);

  const submitInquiry = (formData) => {
    const record = storage.addInquiry(formData);
    toast?.showToast("Thanks — your enquiry has been received. Our team will contact you shortly.");
    return record;
  };

  return (
    <InquiryContext.Provider value={{ isOpen, openInquiry, closeInquiry, prefill, submitInquiry }}>
      {children}
    </InquiryContext.Provider>
  );
}

export const useInquiry = () => useContext(InquiryContext);
