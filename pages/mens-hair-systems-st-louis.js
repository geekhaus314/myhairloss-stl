import ServiceLanding from '../components/ServiceLanding'

export default function MensHairSystems() {
  return (
    <ServiceLanding
      path="/mens-hair-systems-st-louis"
      title="Men's Hair Systems in St. Louis | Brian Ivie Hair and Extensions"
      description="Custom molded men's hair systems fitted in a private suite at the Saint Louis Galleria. Color matching, cutting, and glue-on or tape-on units."
      heading="Men's hair systems, fitted in St. Louis."
      intro="Brian Ivie molds and color matches hair systems for men in a private suite at the Saint Louis Galleria. The first visit is 30 to 45 minutes."
      serviceName="Men's hair systems"
      bookService="Hair System Fitting"
      sections={[
        {
          heading: 'What a fitting includes',
          body: [
            'Each system is molded to the head and color matched in the suite. Brian fits glue-on and tape-on units, then cuts the hair so it sits with the hair you already have.',
            'Custom fitting starts at $200. The exact system is chosen at the visit.',
          ],
        },
        {
          heading: 'Maintenance and repair',
          panel: true,
          body: [
            'The shop lists maintenance as a quarterly service: cleaning, re-bonding, and styling.',
            'Repairs and ventilation are $50 an hour.',
          ],
        },
      ]}
      answers={[
        {
          id: 'private',
          question: 'Is the visit private?',
          answer: 'Yes. The studio is Suite 39, by appointment. You meet with Brian directly.',
        },
        {
          id: 'doctor',
          question: 'Can a hair system replace medical treatment?',
          answer: 'A system is a cosmetic fitting. Brian is not a doctor. If you need medical treatment, he can help you find a physician.',
        },
      ]}
    />
  )
}
