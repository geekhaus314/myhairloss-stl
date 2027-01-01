import ServiceLanding from '../components/ServiceLanding'

export default function WomensHairReplacement() {
  return (
    <ServiceLanding
      path="/womens-hair-replacement-st-louis"
      title="Women's Hair Loss and Hair Replacement in St. Louis | Brian Ivie"
      description="Women's hair replacement, toppers, and extensions with Brian Ivie in a private suite at the Saint Louis Galleria."
      heading="Women's hair replacement in St. Louis."
      intro="Brian fits hair systems, toppers, and extensions for women in a private suite at the Saint Louis Galleria. The first visit is 30 to 45 minutes."
      serviceName="Women's hair replacement"
      bookService="Restoration Consultation (New Client)"
      sections={[
        {
          heading: 'What Brian fits for women',
          body: [
            'The shop carries women\'s human hair wigs and lists hair extensions by custom quote. Brian matches color and talks through coverage, length, and how the piece will be worn.',
            'He also offers laser hair therapy sessions for thinning hair. He is not a doctor and does not prescribe medication.',
          ],
        },
        {
          heading: 'A private first visit',
          panel: true,
          body: [
            'The visit includes a scalp evaluation, color matching, and a plan. A virtual visit is available for 20 to 30 minutes by Zoom or phone.',
          ],
        },
      ]}
      answers={[
        {
          id: 'know',
          question: 'Will the visit stay private?',
          answer: 'Yes. The studio is a private suite, by appointment, at the Saint Louis Galleria.',
        },
        {
          id: 'cost',
          question: 'What does it cost?',
          answer: 'Extensions are a custom quote. Stock wigs in the shop are listed with prices. Brian will say what fits your hair at the visit.',
        },
      ]}
    />
  )
}
