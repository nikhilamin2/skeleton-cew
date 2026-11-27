import { NextRequest, NextResponse } from 'next/server';
import {
  validateBookingForm,
  formatBookingReference,
  type BookingFormValues,
} from '@/lib/booking-validation';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<BookingFormValues>;
    const values: BookingFormValues = {
      fullName: String(body.fullName ?? ''),
      email: String(body.email ?? ''),
      phone: String(body.phone ?? ''),
      eventType: String(body.eventType ?? ''),
      eventDate: String(body.eventDate ?? ''),
      location: String(body.location ?? ''),
      message: String(body.message ?? ''),
    };

    const validation = validateBookingForm(values);
    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, errors: validation.errors },
        { status: 400 }
      );
    }

    const referenceId = formatBookingReference(values.fullName, values.eventDate);

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
      summary: {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        eventType: values.eventType.trim(),
        eventDate: values.eventDate.trim(),
        location: values.location.trim(),
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process enquiry request.' },
      { status: 400 }
    );
  }
}
