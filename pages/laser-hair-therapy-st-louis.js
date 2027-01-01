import ServiceLanding from '../components/ServiceLanding'

export default function LaserHairTherapyStLouis() {
  return (
    <ServiceLanding
      path="/laser-hair-therapy-st-louis"
      title="Laser Hair Therapy in St. Louis | Brian Ivie Hair and Extensions"
      description="Low-level laser hair therapy sessions with Brian Ivie in a private suite at the Saint Louis Galleria, including post-transplant support."
      heading="Laser hair therapy in St. Louis."
      intro="Brian offers low-level laser sessions in a private suite at the Saint Louis Galleria. Sessions are typically 20 to 30 minutes. He is not a doctor."
      serviceName="Laser hair therapy"
      bookService="Laser Hair Therapy"
      sections={[
        {
          heading: 'How a laser plan starts',
          body: [
            'The first visit is a consultation. Brian looks at density and talks through whether laser sessions belong in the plan.',
            'A typical schedule uses 20 to 30 minute sessions. Progress is reviewed over 3 to 6 months.',
          ],
        },
        {
          heading: 'After a transplant',
          panel: true,
          body: [
            'Brian uses laser sessions as post-transplant support. He does not perform transplant surgery. He can help coordinate with a physician.',
          ],
        },
      ]}
      answers={[
        {
          id: 'medical',
          question: 'Is laser therapy medical treatment?',
          answer: 'Brian offers laser sessions as a cosmetic service. He is not a doctor. Ask your physician about medical treatment.',
        },
        {
          id: 'claim',
          question: 'Does laser therapy reverse hair loss?',
          answer: 'Laser sessions are used to support the scalp and follicles. Results vary. Brian will not promise a cure or a guaranteed result.',
        },
      ]}
    />
  )
}
