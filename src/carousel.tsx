import { createRoot } from 'react-dom/client';
import FeatureCarousel from '@/components/ui/feature-carousel';
const container = document.getElementById('diagnostic-carousel');
if (container) createRoot(container).render(<FeatureCarousel />);
