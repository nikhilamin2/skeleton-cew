import type { PerformanceCategory, PerformanceItem } from './crew-data';

export interface BookingFormValues {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export const EVENT_TYPES = [
  'Corporate Gala & Launch',
  'Award Show / Broadcast',
  'Music Festival / Concert',
  'Luxury Wedding & Sangeet',
  'College Fest / Cultural Night',
  'Private Celebration / VIP Event',
] as const;

export function filterPerformances(
  items: PerformanceItem[],
  category: PerformanceCategory
): PerformanceItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function validateBookingForm(values: BookingFormValues): {
  valid: boolean;
  errors: BookingFormErrors;
} {
  const errors: BookingFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim() || digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.eventType.trim()) {
    errors.eventType = 'Please select an event type.';
  }

  if (!values.eventDate.trim()) {
    errors.eventDate = 'Please select a target event date.';
  }

  if (!values.location.trim() || values.location.trim().length < 2) {
    errors.location = 'Please enter the event city or venue.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatBookingReference(fullName: string, eventDate: string): string {
  const cleanInitials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? 'S')
    .join('');
  const dateCompact = eventDate.replace(/-/g, '').slice(2, 8) || '260000';
  return `SDC-${cleanInitials || 'XX'}-${dateCompact}`;
}

export function getNextGalleryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevGalleryIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}
