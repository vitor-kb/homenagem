import AnimatedSection from './AnimatedSection'

export default function Header() {
  return (
    <AnimatedSection>
      <h1 style={{ fontSize: '3rem' }}>1 ano e 5 meses ao seu lado ❤️</h1>
      <p
        style={{
          textAlign: 'center',
          fontSize: '1.3rem',
          maxWidth: '600px',
          margin: '2rem auto'
        }}
      >
        Esse ano e cinco meses foram incríveis, então eu fiz esse site pra eternizar uma parte dos nossos momentos juntos.
      </p>
    </AnimatedSection>
  )
}
