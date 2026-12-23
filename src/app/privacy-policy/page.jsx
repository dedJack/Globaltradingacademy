
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Global Trading Academy",
  description:
    "Read the Privacy Policy of Global Trading Academy to understand how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#050608] text-gray-400">
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">

        {/* Header */}
        <div className="mb-10 border-b border-gray-200 pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Global Trading Academy
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Effective date: 23 December 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="space-y-8 text-[15px] leading-7 text-white-600">

          <section>
            <p>
              Global Trading Academy, S7, Second Floor, Swarn Plaza,
              Vasant Vihar Chowk, Bilaspur, Chhattisgarh, India
              (&quot;we&quot;, &quot;us&quot;) respects your privacy.
              This policy explains what information we collect when
              you enquire about our trading courses, book a free
              appointment or demo class, or message us, and how we
              use it.
            </p>
          </section>

          {/* Information Collection */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              1. Information We Collect
            </h2>

            <p>
              Your name and phone/WhatsApp number when you contact us
              or fill an enquiry form; the course or batch you are
              interested in and appointment/demo details you share;
              messages you send us on WhatsApp, Instagram, Facebook
              or through our website.
            </p>
          </section>

          {/* Usage */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              2. How We Use Your Information
            </h2>

            <p>
              To respond to your enquiry and share course, batch and
              demo information; to schedule and remind you about
              appointments and demo classes you asked for; to send
              course-related updates on WhatsApp or phone.
            </p>

            <p className="mt-3">
              You can stop these messages at any time by replying
              STOP or by contacting us on WhatsApp at{" "}
              <a
                href="https://wa.me/919202103433"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 hover:underline"
              >
                9202103433
              </a>.
            </p>
          </section>

          {/* Sharing */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              3. Sharing of Information
            </h2>

            <p>
              We do not sell your personal information. Messages
              sent through WhatsApp are processed by Meta Platforms
              as part of the WhatsApp Business service. We may share
              information only where required by law.
            </p>
          </section>

          {/* Retention */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              4. Data Retention and Deletion
            </h2>

            <p>
              We keep enquiry information only as long as needed
              for the purposes above. To request correction or
              deletion of your information, contact us on WhatsApp
              at{" "}
              <a
                href="https://wa.me/919202103433"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 hover:underline"
              >
                9202103433
              </a>.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              5. Contact Us
            </h2>

            <p>
              If you have any questions about this Privacy Policy
              or wish to request correction or deletion of your
              information, you can contact us using the details
              below.
            </p>

            <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 p-5">
              <h3 className="mb-3 font-semibold text-gray-600">
                Global Trading Academy
              </h3>

              <p>
                S7, Second Floor, Swarn Plaza,
                Vasant Vihar Chowk, Bilaspur,
                Chhattisgarh, India.
              </p>

              <p className="mt-3">
                <span className="font-medium text-gray-500">
                  WhatsApp:
                </span>{" "}
                <a
                  href="https://wa.me/919202103433"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  9202103433
                </a>
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-gray-200 pt-6">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Global Trading Academy.
            All rights reserved.
          </p>

          <div className="mt-3 text-center">
            <Link
              href="/"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Back to Home
            </Link>
          </div>
        </div>

      </section>
    </main>
  );
}
