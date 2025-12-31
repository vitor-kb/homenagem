import AnimatedSection from './AnimatedSection'
import { useTypewriter } from '../hooks/useTypewriter'
import { useInViewOnce } from '../hooks/useInViewOnce'

export default function Letter() {
  const { ref, isVisible } = useInViewOnce<HTMLDivElement>()

  const text = `
Querida Bia,

Esse último ano com você, se tornou alguém extremamente única e preciosa pra mim
onde cada momento ao seu lado me trazia um sentimento de saudade cada vez maior,
onde eu não queria deixar você longe de mim nem por um segundo. A mulher
mais linda, chelosa, carinhosa, cremosa, saborosa e perfeita que eu poderia ter
a sorte de encontrar nesse mundo, você me trouxe tanta felicidade em tão pouco
tempo, apoio, carinho, amor, parceria, conexão, risadas e momentos dos quais eu
vou guardar pra sempre comigo, mesmo que as vezes eu seja esquecido, eu nunca vou
esquecer o quanto você é especial pra mim e o quanto eu te amo. Ter você comigo
foi como reaprender o que é amar e o que é ser amado de verdade, saber que as
relações podem ser leves, divertidas, cheias de cumplicidade e carinho, eu nunca
me senti tão completo e feliz como me sinto ao seu lado.

Você é a mulher mais incrível e extraordinária que eu já conheci em toda a minha vida.

Obrigado por cada momento, cada abraço, cada beijo, cada risada, cada conversa
profunda e cada bobagem que a gente fez juntos, eu sou muito grato por ter você
na minha vida e por poder compartilhar esse tempo incrível ao seu lado.

Eu quero que o ano de 2026 seja tão incrível quanto 2025 foi.

Feliz Ano Novo, minha docinho de molango 🍓❤️

Você é a minha momozinho momo, momo docinho, docinho momo, minha pitelzinha, minha chelosinha, minha vida toda.

Eu te amo, hoje e sempre ❤️

Do seu nenê fofo,
Vitor.
`

  const typedText = useTypewriter(text, isVisible, 60)

  return (
    <AnimatedSection>
      <div ref={ref}>
        <h2>Para você 💌</h2>

        <pre
          style={{
            whiteSpace: 'pre-wrap',
            fontFamily: 'Playfair Display, serif',
            fontSize: '1.1rem',
            lineHeight: '1.8',
            background: 'rgba(255,255,255,0.6)',
            padding: '2rem',
            borderRadius: '16px',
            minHeight: '200px'
          }}
        >
          {typedText}
        </pre>
      </div>
    </AnimatedSection>
  )
}
