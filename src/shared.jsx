import React from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';

export const media = (name) => import.meta.env.BASE_URL + 'media/' + name;
export const photo = (id) => media(id + '.webp');
export const mapSearch = (query) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
export const mapsDirection = (destination, origin) => 'https://www.google.com/maps/dir/?api=1&destination='
  + encodeURIComponent(destination) + (origin ? '&origin=' + encodeURIComponent(origin) : '');
export const telephone = (number) => 'tel:+81' + number.replace(/\D/g, '').slice(1);

export function External({ href, children, className = '', icon: Icon = ArrowUpRight }) {
  return <a className={'external ' + className} href={href} target="_blank" rel="noopener noreferrer">
    {children}<Icon size={15} aria-hidden="true" />
  </a>;
}

export function NavigateLink({ query, children = 'Google Maps 导航', className }) {
  return <External className={className} href={mapsDirection(query)} icon={MapPin}>{children}</External>;
}

export function Brand({ href = '#overview' }) {
  return <a className="brand" href={href} aria-label="青森冬行，总览">
    <span className="brand-icon"><Compass size={22} strokeWidth={1.5} aria-hidden="true" /></span>
    <span><strong>青森冬行</strong><small>AOMORI IN WINTER</small></span>
  </a>;
}

export function SectionHead({ label, title, children }) {
  return <div className="section-head">
    <div><div className="eyebrow">{label}</div><h2>{title}</h2></div>
    {children}
  </div>;
}
