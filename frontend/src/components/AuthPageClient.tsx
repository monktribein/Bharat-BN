'use client';

import { useRouter } from 'next/navigation';
import BusinessLoginModal from './BusinessLoginModal';

export default function AuthPageClient({
  initialMode = 'login',
}: {
  initialMode?: 'login' | 'signup';
}) {
  const router = useRouter();

  return (
    <div className="min-h-[75vh] bg-slate-50 flex items-center justify-center p-4">
      <BusinessLoginModal
        isOpen={true}
        initialMode={initialMode}
        onClose={() => router.push('/')}
      />
    </div>
  );
}
