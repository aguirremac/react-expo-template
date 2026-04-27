import { create } from "zustand";

interface UIState {
  // Work Order
  createWorkOrderModalOpen: boolean;
  openCreateWorkOrderModal: () => void;
  closeCreateWorkOrderModal: () => void;

  // History
  historyInfoModalOpen: boolean;
  openHistoryInfoModal: () => void;
  closeHistoryInfoModal: () => void;

  // Feedback
  submitForReviewModalOpen: boolean;
  openSubmitForReviewModal: () => void;
  closeSubmitForReviewModal: () => void;

  // Feedback Filter Modal
  feedbackFilterModalOpen: boolean;
  openFeedbackFilterModal: () => void;
  closeFeedbackFilterModal: () => void;

  // Work Order Filter Modal
  workOrderFilterModalOpen: boolean;
  openWorkOrderFilterModal: () => void;
  closeWorkOrderFilterModal: () => void;

  // Image Photo Modal
  imagePhotoModalOpen: boolean;
  openImagePhotoModal: () => void;
  closeImagePhotoModal: () => void;

  // Signature Pad Modal
  signaturePadModalOpen: boolean;
  openSignaturePadModal: () => void;
  closeSignaturePadModal: () => void;
  signature: string | null;
  setSignature: (sig: string | null) => void;
}

export const useUI = create<UIState>((set) => ({
  // Work Order
  createWorkOrderModalOpen: false,
  openCreateWorkOrderModal: () => set({ createWorkOrderModalOpen: true }),
  closeCreateWorkOrderModal: () => set({ createWorkOrderModalOpen: false }),

  // History
  historyInfoModalOpen: false,
  openHistoryInfoModal: () => set({ historyInfoModalOpen: true }),
  closeHistoryInfoModal: () => set({ historyInfoModalOpen: false }),

  // Feedback
  submitForReviewModalOpen: false,
  openSubmitForReviewModal: () => set({ submitForReviewModalOpen: true }),
  closeSubmitForReviewModal: () => set({ submitForReviewModalOpen: false }),

  // Feedback Filter Modal
  feedbackFilterModalOpen: false,
  openFeedbackFilterModal: () => set({ feedbackFilterModalOpen: true }),
  closeFeedbackFilterModal: () => set({ feedbackFilterModalOpen: false }),

  // Work Order Filter Modal
  workOrderFilterModalOpen: false,
  openWorkOrderFilterModal: () => set({ workOrderFilterModalOpen: true }),
  closeWorkOrderFilterModal: () => set({ workOrderFilterModalOpen: false }),

  // Image Photo Modal
  imagePhotoModalOpen: false,
  openImagePhotoModal: () => set({ imagePhotoModalOpen: true }),
  closeImagePhotoModal: () => set({ imagePhotoModalOpen: false }),

  // Signature Pad Modal
  signaturePadModalOpen: false,
  openSignaturePadModal: () => set({ signaturePadModalOpen: true }),
  closeSignaturePadModal: () => set({ signaturePadModalOpen: false }),
  signature: null,
  setSignature: (sig: string | null) => set({ signature: sig }),
}));
