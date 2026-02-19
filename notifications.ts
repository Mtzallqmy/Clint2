import { toast } from "sonner";

/**
 * نظام إشعارات مخصص للموقع العربي
 * يوفر واجهة سهلة لعرض إشعارات جميلة ومتناسقة
 */

export const notifications = {
  /**
   * إشعار نجاح
   */
  success: (message: string, options?: { description?: string; duration?: number }) => {
    toast.success(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إشعار خطأ
   */
  error: (message: string, options?: { description?: string; duration?: number }) => {
    toast.error(message, {
      description: options?.description,
      duration: options?.duration || 5000,
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إشعار تحذير
   */
  warning: (message: string, options?: { description?: string; duration?: number }) => {
    toast.warning(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إشعار معلومات
   */
  info: (message: string, options?: { description?: string; duration?: number }) => {
    toast.info(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إشعار مع زر إجراء
   */
  withAction: (
    message: string,
    options: {
      description?: string;
      actionLabel: string;
      onAction: () => void;
      duration?: number;
    }
  ) => {
    toast(message, {
      description: options.description,
      duration: options.duration || 5000,
      action: {
        label: options.actionLabel,
        onClick: options.onAction,
      },
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إشعار تحميل
   */
  loading: (message: string) => {
    return toast.loading(message, {
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إشعار وعد (Promise)
   */
  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string;
      error: string;
    }
  ) => {
    return toast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
      style: {
        direction: 'rtl',
      },
    });
  },

  /**
   * إغلاق إشعار محدد
   */
  dismiss: (toastId?: string | number) => {
    toast.dismiss(toastId);
  },

  /**
   * إشعار مخصص بالكامل
   */
  custom: (message: string, options?: any) => {
    toast(message, {
      ...options,
      style: {
        direction: 'rtl',
        ...options?.style,
      },
    });
  },
};

// أمثلة على الاستخدام:
// notifications.success("تم الحفظ بنجاح!");
// notifications.error("حدث خطأ أثناء العملية");
// notifications.warning("يرجى التحقق من البيانات");
// notifications.info("معلومة مفيدة");
// notifications.withAction("هل تريد التراجع؟", {
//   actionLabel: "تراجع",
//   onAction: () => console.log("تم التراجع")
// });
