import { createRoot } from 'react-dom/client';
import FeatureCarousel from '@/components/ui/feature-carousel';
const container = document.getElementById('practice-carousel');
if (container) createRoot(container).render(<FeatureCarousel />);
