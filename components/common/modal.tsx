import * as React from 'react';
import { Button } from '@/components/common/button';
import { Icon } from '@/components/common/icon';
import { cn } from '@/src/lib/utils';

export interface ModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  close: () => void;
  isOpen: boolean;
  children: React.ReactNode;
  title?: React.ReactNode;
  titleClassName?: string;
  closeOnOverlayClick?: boolean;
  relativeToParent?: boolean;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
  panelClassName?: string;
  bodyClassName?: string;
}

export interface ModalContentProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  titleClassName?: string;
  panelClassName?: string;
  bodyClassName?: string;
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
  Modal: React.FC<ModalContentProps>;
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      close,
      isOpen,
      children,
      title,
      titleClassName,
      closeOnOverlayClick = true,
      relativeToParent = false,
      className,
      overlayClassName,
      contentClassName,
      panelClassName,
      bodyClassName,
      ...props
    },
    ref
  ) => {
    const [isClosing, setIsClosing] = React.useState(false);

    const closeModal = () => {
      setIsClosing(true);
    };

    React.useEffect(() => {
      if (isOpen) {
        if (!relativeToParent) {
          document.body.style.overflow = 'hidden';
        }
      } else if (isClosing) {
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
        setIsClosing(false);
        close();
      }
    };

    if (!isOpen && !isClosing) {
      return null;
    }

    const renderTitle = () => {
      if (!title) {
        return null;
      }

      if (typeof title === 'string') {
        return (
          <h2 className={cn('pt-2 text-lg font-bold text-center', titleClassName)}>
            {title}
          </h2>
        );
      }

      return title;
    };

    return (
      <div
        ref={ref}
        className={cn(
          'bg-transparent flex items-center justify-center',
          relativeToParent ? 'absolute inset-0' : 'fixed inset-0 z-50',
          className
        )}
        {...props}
      >
        <div
          className={cn(
            'absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-200',
            isClosing ? 'opacity-0' : 'opacity-100',
            overlayClassName
          )}
          onClick={handleOverlayClick}
        />

        <div
          className={cn(
            'relative z-10 w-full transform transition-all duration-200',
            isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100',
            contentClassName
          )}
          onTransitionEnd={handleTransitionEnd}
        >
          <div
            className={cn(
              'relative flex w-full max-h-[calc(100vh-2rem)] flex-col overflow-hidden',
              panelClassName
            )}
          >
            <div className="relative shrink-0 px-8 py-7">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute left-4 top-4 h-8 w-8 rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
                onClick={closeModal}
                aria-label="بستن"
              >
                <Icon size="sm">x</Icon>
              </Button>
              {renderTitle()}
            </div>

            <div className={cn('flex-1 flex justify-center overflow-y-auto px-8 pb-7', bodyClassName)}>
              {children}
            </div>
          </div>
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

  const ModalComponent: React.FC<ModalContentProps> = React.useCallback(
    ({ children, title, titleClassName, panelClassName, bodyClassName }) => (
      <Modal
        close={close}
        isOpen={isOpen}
        title={title}
        titleClassName={titleClassName}
        closeOnOverlayClick={closeOnOverlayClick}
        relativeToParent={relativeToParent}
        className={className}
        overlayClassName={overlayClassName}
        contentClassName={contentClassName}
        panelClassName={panelClassName}
        bodyClassName={bodyClassName}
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
