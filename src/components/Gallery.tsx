import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

export default function Gallery() {
  const photos = ['3.jpg', '5.jpg', 'foto-espelho.jpg', 'lavando-louca.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg', 'natal-juntos.jpg', '11.jpg', 'jota.jpg', '12.jpg', '14.jpg', '15.jpg', '17.jpg', '18.jpg', '19.jpg', '20.jpg', '21.jpg']

return (
    <AnimatedSection>
      <h2>Nossos momentos 📸</h2>

      <div
        style={{
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))'
        }}
      >
        {photos.map((photo, index) => (
          <motion.img
            key={photo}
            src={`/photos/gallery/${photo}`}
            alt="Momento nosso"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            style={{ width: '100%', borderRadius: '12px' }}
          />
        ))}
      </div>
    </AnimatedSection>
  )
}
