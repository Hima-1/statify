// hooks/useModal.ts

import { useModalStore, ModalProps } from '@/stores/useModalStore';
import { ModalType } from '@/types/modalTypes';

// Re-export the ModalType for convenience
export { ModalType };

/**
 * OpenModalOptions - Additional options when opening a modal
 *
 * Can be used to control modal behavior like forcing a specific container type.
 */
export interface OpenModalOptions {
  containerOverride?: "dialog" | "sidebar" | "auto";
  allowStacking?: boolean; // Allow modal stacking, default false (no stacking)
  [key: string]: any;
}

/**
 * useModal - Hook to access and manage modals in the application
 *
 * This hook provides a simple and type-safe interface for:
 * 1. Accessing modal state (active list, top modal, etc.)
 * 2. Performing actions (open, close, replace)
 * 3. Getting modal status information
 *
 * @returns Object containing modal state and manipulation functions
 */
export const useModal = () => {
    // Access basic state and actions from store
    const modals = useModalStore(state => state.modals);
    const openModalBase = useModalStore(state => state.openModal);
    const closeModal = useModalStore(state => state.closeModal);
    const closeAllModals = useModalStore(state => state.closeAllModals);

    // Additional actions from store
    const hasOpenModals = useModalStore(state => state.hasOpenModals);
    const getTopModal = useModalStore(state => state.getTopModal);
    const isModalOpen = useModalStore(state => state.isModalOpen);
    const closeModalsByType = useModalStore(state => state.closeModalsByType);
    const replaceModal = useModalStore(state => state.replaceModal);

    // Information about the top modal (if any)
    const currentModalType = modals.length > 0 ? modals[modals.length - 1].type : null;
    const currentModalId = modals.length > 0 ? modals[modals.length - 1].id : null;

    // Enhanced openModal function that supports options
    const openModal = (type: ModalType, propsOrOptions?: ModalProps | OpenModalOptions) => {
        // Extract stacking options if present
        const allowStacking = propsOrOptions && 'allowStacking' in propsOrOptions
            ? propsOrOptions.allowStacking
            : false;

        // If stacking is not allowed and a modal is open, close existing modals first
        if (!allowStacking && hasOpenModals()) {
            closeAllModals();
        }

        openModalBase(type, propsOrOptions);
    };

    return { 
        // State
        modals,
        currentModalType,
        currentModalId,
        
        // Aksi dasar
        openModal,
        closeModal,
        closeAllModals,
        
        // Aksi tambahan
        hasOpenModals,
        getTopModal,
        isModalOpen,
        closeModalsByType,
        replaceModal
    };
};
