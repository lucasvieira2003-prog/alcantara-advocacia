"use client";

import { useState, useEffect, useRef, useCallback, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Building2, BriefcaseBusiness, FileText, Scale, CarFront, IdCard, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { practiceAreas } from '@/lib/practice-areas';
import { WhatsAppIcon } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

const icons = [Building2, BriefcaseBusiness, FileText, Scale, CarFront, IdCard];
const INTERVAL = 7000;
const wrap = (value: number) => ((value % practiceAreas.length) + practiceAreas.length) % practiceAreas.length;

export default function FeatureCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const reducedMotion = useReducedMotion();
  const region = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = practiceAreas[index];
  const running = !paused && !hovered && !focused && visible && pageVisible && !reducedMotion;
  const select = useCallback((next: number) => { setIndex(wrap(next)); setPaused(true); }, []);

  useEffect(() => {
    const fallback = document.getElementById('practice-fallback');
    if (fallback) fallback.hidden = true;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    if (region.current) observer.observe(region.current);
    const visibility = () => setPageVisible(document.visibilityState === 'visible');
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', visibility); if (fallback) fallback.hidden = false; };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(i => wrap(i + 1)), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next++;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next--;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = practiceAreas.length - 1;
    else return;
    event.preventDefault();
    select(next);
    chipRefs.current[wrap(next)]?.focus({ preventScroll: true });
  }

  return <div ref={region} className="feature-carousel" role="region" aria-roledescription="carrossel" aria-label="Áreas de atuação jurídica"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="feature-selector">
      <p className="selector-label">Conheça cada área</p>
      <label className="mobile-area-picker"><span>Área de atuação</span><select value={index} onChange={event => select(Number(event.target.value))}>{practiceAreas.map((area, i) => <option key={area.id} value={i}>{area.label}</option>)}</select></label>
      <div className="feature-reel" role="tablist" aria-label="Selecione uma área de atuação" aria-orientation="vertical" onKeyDown={keyboard}>
        {practiceAreas.map((feature, i) => {
          const distance = wrap(i - index + 3) - 3;
          const active = i === index;
          const Icon = icons[i];
          return <motion.div key={feature.id} className="feature-chip-position" initial={false}
            animate={{ y: distance * 76, opacity: Math.abs(distance) > 2 ? 0 : active ? 1 : Math.abs(distance) === 1 ? 0.65 : 0.35 }}
            transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 100, damping: 23 }}
            style={{ zIndex: active ? 3 : 1, pointerEvents: Math.abs(distance) > 2 ? 'none' : 'auto' }}>
            <button ref={el => { chipRefs.current[i] = el; }} id={'area-tab-' + feature.id} type="button" role="tab"
              aria-selected={active} aria-controls={'area-panel-' + feature.id} tabIndex={active ? 0 : -1}
              className={cn('feature-chip', active && 'is-active')} onClick={() => select(i)}>
              <Icon size={20} strokeWidth={1.4} aria-hidden="true" /><span>{feature.label}</span>
            </button>
          </motion.div>;
        })}
      </div>
      <div className="carousel-controls">
        <div className="carousel-navigation"><button type="button" onClick={() => select(index - 1)} aria-label="Área anterior"><ChevronLeft size={20} /></button>
        <span className="carousel-count" aria-hidden="true">{String(index + 1).padStart(2, '0')} <span>/ {String(practiceAreas.length).padStart(2, '0')}</span></span>
        <button type="button" onClick={() => select(index + 1)} aria-label="Próxima área"><ChevronRight size={20} /></button></div>
        {!reducedMotion && <button type="button" className="autoplay-toggle" onClick={() => setPaused(p => !p)} aria-label={paused ? 'Ativar rotação automática' : 'Pausar rotação automática'}>
          {paused ? <Play size={14} /> : <Pause size={14} />}<span>{paused ? 'Reproduzir' : 'Pausar'}</span>
        </button>}
      </div>
    </div>
    <div className="feature-stage"
      onTouchStart={event => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
      onTouchEnd={event => {
        if (!touchStart.current) return;
        const dx = event.changedTouches[0].clientX - touchStart.current.x;
        const dy = event.changedTouches[0].clientY - touchStart.current.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) select(index + (dx < 0 ? 1 : -1));
        touchStart.current = null;
      }} onTouchCancel={() => { touchStart.current = null; }}>
      <div className="feature-deck">
        {practiceAreas.map((feature, i) => {
          const distance = wrap(i - index + 3) - 3;
          const active = distance === 0;
          const adjacent = Math.abs(distance) === 1;
          return <motion.div key={feature.id} className="feature-card" id={'area-panel-' + feature.id} role="tabpanel"
            aria-labelledby={'area-tab-' + feature.id} aria-hidden={!active} inert={!active} initial={false}
            animate={{ x: active ? '0%' : distance < 0 ? '-18%' : '18%', scale: active ? 1 : adjacent ? 0.9 : 0.8,
              rotate: active ? 0 : distance < 0 ? -5 : 5, opacity: active ? 1 : adjacent ? 0.3 : 0, zIndex: active ? 20 : adjacent ? 10 : 0 }}
            transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 26 }}
            style={{ pointerEvents: active ? 'auto' : 'none' }}>
            <img src={feature.image} alt={feature.alt} loading={i === 0 ? 'eager' : 'lazy'} width="900" height="1200" draggable="false" />
            <div className="feature-card-shade" />
            <span className="feature-category">{feature.category}</span>
            <div className="feature-card-copy"><h3>{feature.title}</h3><p>{feature.description}</p></div>
          </motion.div>;
        })}
      </div>
      <span className="feature-image-caption">Imagens ilustrativas</span>
    </div>
    <div className="feature-detail" aria-live={running ? 'off' : 'polite'} aria-atomic="true">
      <div><p className="detail-label">Como podemos atuar</p><ul>{current.items.map(item => <li key={item}>{item}</li>)}</ul></div>
      <a className="text-link" href="https://wa.link/ufv5k1" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click"><WhatsAppIcon /><span>Conversar sobre esta área</span></a>
    </div>
  </div>;
}
