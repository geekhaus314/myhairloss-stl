import ServiceLanding from '../components/ServiceLanding'

export default function HairExtensionsGalleria() {
  return (
    <ServiceLanding
      path="/hair-extensions-st-louis-galleria"
      title="Hair Extensions at the St. Louis Galleria | Brian Ivie"
      description="Hair extensions for length, volume, or color, fitted by Brian Ivie in a private suite at the Saint Louis Galleria."
      heading="Hair extensions at the Saint Louis Galleria."
      intro="Brian applies extensions for length, volume, or color in a private suite at the Saint Louis Galleria. Pricing is a custom quote."
      serviceName="Hair extensions"
      bookService="Hair Extensions"
      sections={[
        {
          heading: 'What the visit covers',
          body: [
            'Brian matches color to the hair you have, then applies the extensions so they move with your own hair.',
            'Removal is done in the suite. The first visit is 30 to 45 minutes.',
          ],
        },
        {
          heading: 'Cost and booking',
          panel: true,
          body: [
            'Extensions are listed as a custom quote. Call (878) ADD-HAIR or book a private consultation to talk through the work.',
          ],
        },
      ]}
      answers={[
        {
          id: 'private',
          question: 'Where is the appointment?',
          answer: 'Suite 39, 1194 St Louis Galleria St, St. Louis, MO 63117. Visits are by appointment.',
        },
        {
          id: 'virtual',
          question: 'Can I start without coming in?',
          answer: 'Yes. A virtual visit runs 20 to 30 minutes by Zoom or phone.',
        },
      ]}
    />
  )
}
