import { motion } from 'framer-motion'
import { timeline } from '../data/timeline'
import AnimatedSection from './AnimatedSection'

export default function Timeline() {
  return (
    <AnimatedSection>
      <h2>Nossa história</h2>

      {timeline.map((moment, index) => {
        const isEven = index % 2 === 0

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              flexDirection: isEven ? 'row' : 'row-reverse',
              gap: '2rem',
              alignItems: 'center',
              marginBottom: '4rem',
              flexWrap: 'wrap'
            }}
          >
            <img
              src={moment.photo}
              alt={moment.title}
              style={{
                width: '280px',
                borderRadius: '16px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}
            />

            <div style={{ maxWidth: '450px' }}>
              <strong>{moment.date}</strong>
              <h3>{moment.title}</h3>
              <p>{moment.description}</p>
            </div>
          </motion.div>
        )
      })}
    </AnimatedSection>
  )
}
