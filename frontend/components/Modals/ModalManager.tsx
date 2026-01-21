"use client";

import React, { useEffect } from "react";
import { useModal } from "@/hooks/useModal";
import ModalRenderer from "./ModalRenderer";
import { useOnborda } from "onborda";

interface ModalManagerProps {
  // Optional callback to filter or customize which modals to display
  // Useful for different views that need special modal handling
  customFilter?: (modalId: string) => boolean;
  
  // Optional custom container type
  containerType?: "dialog" | "sidebar";
}

/**
 * ModalManager - Manages modal display in the application
 *
 * This component is responsible for:
 * 1. Retrieving active modals from store
 * 2. Filtering modals to display (optional)
 * 3. Rendering each modal with ModalRenderer
 * 4. Managing product tour for opened modals
 *
 * Used in dashboard layout to display modals with different view types
 * (dialog/sidebar) as needed.
 */
const ModalManager: React.FC<ModalManagerProps> = ({
  customFilter,
  containerType = "dialog"
}) => {
  const { modals, closeModal } = useModal();
  const { closeOnborda } = useOnborda();
  
  // Filter modals if a custom filter is provided
  const visibleModals = customFilter 
    ? modals.filter(modal => customFilter(modal.id))
    : modals;
  
  // Clean up product tour when modals change or close
  useEffect(() => {
    return () => {
      // Close any active tour when the modal is closed
      closeOnborda();
    };
  }, [closeOnborda]);
  
  if (visibleModals.length === 0) return null;
  
  return (
    <>
      {visibleModals.map((modal) => {
        return (
          <ModalRenderer
            key={modal.id}
            id={modal.id}
            modalType={modal.type}
            onClose={() => {
              // Close any active tour before closing the modal
              closeOnborda();
              closeModal(modal.id);
            }}
            containerType={containerType}
            {...modal.props}
          />
        );
      })}
    </>
  );
};

export default ModalManager;