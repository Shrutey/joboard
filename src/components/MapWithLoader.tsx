import React, { lazy, Suspense } from 'react';

const SimpleMap = lazy(() => import('./Map'));

function MapWithLoader() {
  return (
    <Suspense
      fallback={
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '60vh',
        }}>
          <div className="spinner" />
          <style>{`
            .spinner {
              border: 6px solid #f3f3f3;
              border-top: 6px solid #2296f3;
              border-radius: 50%;
              width: 40px;
              height: 40px;
              animation: spin 1s linear infinite;
            }
            @keyframes spin {
              0% { transform: rotate(0deg);}
              100% { transform: rotate(360deg);}
            }
          `}</style>
        </div>
      }
    >
      <SimpleMap />
    </Suspense>
  );
}

export default MapWithLoader;
export {};
