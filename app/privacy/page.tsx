export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col gap-0 pb-8">
      {/* Hero Section */}
      <section className="w-full py-8 md:py-12 lg:py-16 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Privacy Policy</h1>
              <p className="text-muted-foreground md:text-lg">Last updated: May 1, 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="w-full py-8 md:py-12 lg:py-16">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-3">Introduction</h2>
              <p className="text-muted-foreground">
                OSO SOFTNOVA SOLUTIONS ("we," "our," or "us") respects your privacy and is committed to protecting it
                through our compliance with this policy. This policy describes the types of information we may collect
                from you or that you may provide when you visit our website and our practices for collecting, using,
                maintaining, protecting, and disclosing that information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                We collect several types of information from and about users of our website, including:
              </p>
              <ul className="list-disc pl-8 space-y-2 text-muted-foreground">
                <li>
                  Personal information such as name, email address, and phone number when you fill out our contact form
                  or subscribe to our newsletter.
                </li>
                <li>
                  Information about your internet connection, the equipment you use to access our website, and usage
                  details.
                </li>
                <li>
                  Non-personal identification information, including browser name, type of computer, and technical
                  information about your means of connection to our website.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">How We Collect Information</h2>
              <p className="text-muted-foreground mb-4">
                We collect information directly from you when you provide it to us and automatically as you navigate
                through the site. Information collected automatically may include usage details, IP addresses, and
                information collected through cookies and other tracking technologies.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use information that we collect about you or that you provide to us:
              </p>
              <ul className="list-disc pl-8 space-y-2 text-muted-foreground">
                <li>To present our website and its contents to you.</li>
                <li>To provide you with information, products, or services that you request from us.</li>
                <li>To fulfill any other purpose for which you provide it.</li>
                <li>To provide you with notices about your account/subscription.</li>
                <li>To carry out our obligations and enforce our rights.</li>
                <li>
                  To notify you about changes to our website or any products or services we offer or provide through it.
                </li>
                <li>In any other way we may describe when you provide the information.</li>
                <li>For any other purpose with your consent.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Disclosure of Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We may disclose aggregated information about our users, and information that does not identify any
                individual, without restriction. We may disclose personal information that we collect or you provide:
              </p>
              <ul className="list-disc pl-8 space-y-2 text-muted-foreground">
                <li>To our subsidiaries and affiliates.</li>
                <li>
                  To contractors, service providers, and other third parties we use to support our business and who are
                  bound by contractual obligations to keep personal information confidential.
                </li>
                <li>
                  To a buyer or other successor in the event of a merger, divestiture, restructuring, or other sale.
                </li>
                <li>To fulfill the purpose for which you provide it.</li>
                <li>For any other purpose disclosed by us when you provide the information.</li>
                <li>With your consent.</li>
                <li>
                  To comply with any court order, law, or legal process, including to respond to any government or
                  regulatory request.
                </li>
                <li>
                  To enforce or apply our terms of use and other agreements, including for billing and collection
                  purposes.
                </li>
                <li>
                  If we believe disclosure is necessary or appropriate to protect the rights, property, or safety of OSO
                  SOFTNOVA SOLUTIONS, our customers, or others.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Data Security</h2>
              <p className="text-muted-foreground">
                We have implemented measures designed to secure your personal information from accidental loss and from
                unauthorized access, use, alteration, and disclosure. All information you provide to us is stored on
                secure servers behind firewalls. Unfortunately, the transmission of information via the internet is not
                completely secure. Although we do our best to protect your personal information, we cannot guarantee the
                security of your personal information transmitted to our website. Any transmission of personal
                information is at your own risk.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
              <p className="text-muted-foreground mb-4">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-8 space-y-2 text-muted-foreground">
                <li>The right to access personal information we hold about you.</li>
                <li>The right to request correction of inaccurate personal information.</li>
                <li>The right to request deletion of your personal information.</li>
                <li>The right to withdraw consent.</li>
                <li>The right to lodge a complaint with a supervisory authority.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Changes to Our Privacy Policy</h2>
              <p className="text-muted-foreground">
                It is our policy to post any changes we make to our privacy policy on this page. If we make material
                changes to how we treat our users' personal information, we will notify you through a notice on the
                website home page. The date the privacy policy was last revised is identified at the top of the page.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                To ask questions or comment about this privacy policy and our privacy practices, contact us at:
                ososoftnovasolutions@gmail.com with the Subject Line <strong>"Privacy Policy"</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
