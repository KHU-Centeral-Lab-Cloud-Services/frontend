import * as React from 'react';
import { cn } from '@/src/lib/utils';

export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  close: () => void;
  isOpen: boolean;
  children: React.ReactNode;
  closeOnOverlayClick?: boolean;
  relativeToParent?: boolean;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
}

export interface UseModalOptions {
  closeOnOverlayClick?: boolean;
  relativeToParent?: boolean;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
}

export interface UseModalReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  Modal: React.FC<{ children: React.ReactNode }>;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      close,
      isOpen,
      children,
      closeOnOverlayClick = true,
      relativeToParent = false,
      className,
      overlayClassName,
      contentClassName,
      ...props
    },
    ref
  ) => {
    const [isClosing, setIsClosing] = React.useState(false);

    const closeModal = () => {
      setIsClosing(true);
    }

    React.useEffect(() => {
      console.log("modal is open" + isOpen);
      if (isOpen) {
        // Prevent body scroll when modal is open
        if (!relativeToParent) {
          document.body.style.overflow = 'hidden';
        }
      } else if (isClosing) {
        // Re-enable body scroll when modal closes
        if (!relativeToParent) {
          document.body.style.overflow = 'unset';
        }
      }

      return () => {
        if (!relativeToParent) {
          document.body.style.overflow = 'unset';
        }
      };
    }, [isOpen, relativeToParent, isClosing]);

    React.useEffect(() => {
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          closeModal();
        }
      };

      if (isOpen) {
        document.addEventListener('keydown', handleEscape);
      }

      return () => {
        document.removeEventListener('keydown', handleEscape);
      };
    }, [isOpen]);

    const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnOverlayClick && event.target === event.currentTarget) {
        closeModal();
      }
    };

    const handleTransitionEnd = () => {
      if (isClosing) {
        setIsClosing(false); // Reset closing state after animation
        close();
      }
    };

    // Don't render anything if modal is not open and not in closing state
    if (!isOpen && !isClosing) {
      return null;
    }

    return (
      <div
        ref={ref}
        className={cn(
          'bg-transparent flex items-center justify-center',
          relativeToParent
            ? 'absolute inset-0'
            : 'fixed inset-0 z-50',
          className
        )}
        {...props}
      >
        {/* Overlay */}
        <div
          className={cn(
            'absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-200',
            isClosing ? 'opacity-0' : 'opacity-100',
            overlayClassName
          )}
          onClick={handleOverlayClick}
        />

        {/* Content */}
        <div
          className={cn(
            'relative z-10 w-full transform transition-all duration-200',
            isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100',
            contentClassName
          )}
          onTransitionEnd={handleTransitionEnd}
        >
          {children}
        </div>
      </div>
    );
  }
);

Modal.displayName = 'Modal';

export const useModal = (options: UseModalOptions = {}): UseModalReturn => {
  const [isOpen, setIsOpen] = React.useState(false);
  const {
    closeOnOverlayClick = true,
    relativeToParent = false,
    className,
    overlayClassName,
    contentClassName,
  } = options;

  const open = React.useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggle = React.useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const ModalComponent: React.FC<{ children: React.ReactNode }> = React.useCallback(
    ({ children }) => (
      <Modal
        close={close}
        isOpen={isOpen}
        closeOnOverlayClick={closeOnOverlayClick}
        relativeToParent={relativeToParent}
        className={className}
        overlayClassName={overlayClassName}
        contentClassName={contentClassName}
      >
        {children}
      </Modal>
    ),
    [
      isOpen,
      close,
      closeOnOverlayClick,
      relativeToParent,
      className,
      overlayClassName,
      contentClassName,
    ]
  );

  return {
    isOpen,
    open,
    close,
    toggle,
    Modal: ModalComponent,
  };
};
