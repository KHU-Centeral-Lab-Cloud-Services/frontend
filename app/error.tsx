'use client';

import { useEffect } from 'react';
import { Button } from '@/components/common/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-6 px-4 text-center">
      <h2 className="text-title2 font-bold text-foreground">مشکلی پیش آمد</h2>
      <p className="text-body1 text-foreground/80 max-w-md">
        بارگذاری صفحه با خطا مواجه شد. لطفاً دوباره تلاش کنید.
      </p>
      <Button variant="default" size="v2" onClick={() => reset()}>
        تلاش مجدد
      </Button>
    </div>
  );
}
