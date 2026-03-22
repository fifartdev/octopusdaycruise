import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const BookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  sailingType: z.enum(["morning", "sunset"]),
  numberOfGuests: z.number().int().min(1).max(8),
  specialRequests: z.string().max(500).optional(),
});

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = BookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const { name, email, phone, date, sailingType, numberOfGuests, specialRequests } =
    parsed.data;

  const sailingLabel =
    sailingType === "morning" ? "Morning Bliss (09:00)" : "Golden Hour Sunset (16:30)";

  const formattedDate = new Date(date).toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  try {
    // Operator notification
    await resend.emails.send({
      from: "Octopus One Day Cruise <bookings@octopusdaycruise.com>",
      to: "hello@octopusdaycruise.com",
      subject: `🛶 New Booking Request — ${sailingLabel} on ${formattedDate}`,
      html: `
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial, sans-serif; color: #0D2B3E; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0077A8, #00BCD4); padding: 30px; border-radius: 16px 16px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Booking Request</h1>
            <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Octopus One Day Cruise</p>
          </div>
          <div style="background: #fff; border: 1px solid #B2EBF2; border-top: 0; border-radius: 0 0 16px 16px; padding: 30px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #E0F7FA;">
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8; width: 40%;">Guest Name</td>
                <td style="padding: 12px 0;">${name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E0F7FA;">
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8;">Email</td>
                <td style="padding: 12px 0;"><a href="mailto:${email}" style="color: #0077A8;">${email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #E0F7FA;">
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8;">Phone</td>
                <td style="padding: 12px 0;">${phone}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E0F7FA;">
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8;">Date</td>
                <td style="padding: 12px 0;">${formattedDate}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E0F7FA;">
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8;">Sailing</td>
                <td style="padding: 12px 0;">${sailingLabel}</td>
              </tr>
              <tr style="border-bottom: 1px solid #E0F7FA;">
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8;">Guests</td>
                <td style="padding: 12px 0;">${numberOfGuests} ${numberOfGuests === 1 ? "person" : "people"}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: bold; color: #0077A8; vertical-align: top;">Special Requests</td>
                <td style="padding: 12px 0;">${specialRequests ?? "None"}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; padding: 16px; background: #E0F7FA; border-radius: 8px; font-size: 13px; color: #4a6b7a;">
              Reply directly to this email to contact the guest at ${email}
            </div>
          </div>
        </body>
        </html>
      `,
      replyTo: email,
    });

    // Guest confirmation
    await resend.emails.send({
      from: "Octopus One Day Cruise <hello@octopusdaycruise.com>",
      to: email,
      subject: `Your Booking Request — ${sailingLabel} aboard ALMYRA`,
      html: `
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial, sans-serif; color: #0D2B3E; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #0077A8, #00BCD4); padding: 40px 30px; border-radius: 16px 16px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Thank you, ${name}!</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 10px 0 0; font-size: 16px;">
              Your booking request has been received
            </p>
          </div>
          <div style="background: #fff; border: 1px solid #B2EBF2; border-top: 0; border-radius: 0 0 16px 16px; padding: 30px;">
            <p style="font-size: 15px; line-height: 1.7; color: #4a6b7a;">
              We're thrilled you're joining us aboard <strong style="color: #0077A8;">ALMYRA</strong>!
              Here's a summary of your request:
            </p>

            <div style="background: #f1f8fa; border-radius: 12px; padding: 20px; margin: 20px 0;">
              <table style="width: 100%;">
                <tr>
                  <td style="padding: 6px 0; color: #0077A8; font-weight: bold;">Sailing</td>
                  <td style="padding: 6px 0; text-align: right;">${sailingLabel}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #0077A8; font-weight: bold;">Date</td>
                  <td style="padding: 6px 0; text-align: right;">${formattedDate}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #0077A8; font-weight: bold;">Guests</td>
                  <td style="padding: 6px 0; text-align: right;">${numberOfGuests} ${numberOfGuests === 1 ? "person" : "people"}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #0077A8; font-weight: bold;">Meeting Point</td>
                  <td style="padding: 6px 0; text-align: right;">Last pier, Kallithea Marina</td>
                </tr>
              </table>
            </div>

            <h3 style="color: #0077A8; margin: 24px 0 10px;">What happens next?</h3>
            <p style="font-size: 14px; line-height: 1.7; color: #4a6b7a;">
              Our team will review your request and get back to you within <strong>24 hours</strong>
              with availability confirmation and payment details.
            </p>

            <div style="background: #E0F7FA; border-radius: 10px; padding: 14px 16px; margin: 20px 0; font-size: 13px; color: #0D2B3E;">
              <strong>📅 Free Cancellation:</strong> You can cancel up to 24 hours before departure for a full refund.
            </div>

            <p style="font-size: 14px; line-height: 1.7; color: #4a6b7a;">
              Questions? Simply reply to this email or reach us at
              <a href="mailto:hello@octopusdaycruise.com" style="color: #0077A8;">hello@octopusdaycruise.com</a>
            </p>

            <p style="margin-top: 28px; color: #0D2B3E;">
              With warm Aegean regards,<br/>
              <strong>The Octopus One Day Cruise Crew</strong><br/>
              <span style="color: #0077A8; font-size: 13px;">Kallithea Marina, Athens, Greece</span>
            </p>
          </div>
        </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
