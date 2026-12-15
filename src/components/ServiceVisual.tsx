/**
 * Large service-appropriate visual preview for each of the 6 core services (Modules A-F)
 */
export function ServiceVisual({ moduleId }: { moduleId: string }) {
  const visuals: Record<string, { src: string; alt: string }> = {
    erp: {
      src: '/images/hero-platform.jpg',
      alt: 'Enterprise Resource Planning Dashboard',
    },
    ai: {
      src: '/images/phase-ai.jpg',
      alt: 'Artificial Intelligence & Machine Learning Engine',
    },
    crm: {
      src: '/images/phase-crm.jpg',
      alt: 'Customer Relationship Management & Sales Analytics',
    },
    cloud: {
      src: '/images/phase-cloud.jpg',
      alt: 'Cloud Computing & Multi-Region Server Infrastructure',
    },
    security: {
      src: '/images/phase-security.jpg',
      alt: 'Security & QA Operations Dashboard',
    },
    mobile: {
      src: '/images/phase-mobile.jpg',
      alt: 'iOS & Android Executive & Employee Mobile Suite',
    },
  };

  const current = visuals[moduleId] ?? visuals.erp;

  return (
    <div className="overflow-hidden rounded-2xl border border-blue-400/25 bg-white/5">
      <img
        src={current.src}
        alt={current.alt}
        className="aspect-[16/9] w-full object-cover"
      />
    </div>
  );
}
