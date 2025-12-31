import logo1 from '../assets/images/logo1.png'
import logo2 from '../assets/images/logo2.png'
import logo3 from '../assets/images/logo3.png'
import logo4 from '../assets/images/logo4.png'
import logo5 from '../assets/images/logo5.png'
import logo6 from '../assets/images/logo6.png'
import logo7 from '../assets/images/logo7.png'
import logo8 from '../assets/images/logo8.png'

const cards = [
  { img: logo1, title: 'Action Adventure', text: 'Immersive open-world experiences.' },
  { img: logo2, title: 'Strategy Games', text: 'Plan, conquer, and dominate.' },
  { img: logo3, title: 'Multiplayer Worlds', text: 'Connect with millions of players.' },
  { img: logo4, title: 'RPG Universes', text: 'Epic stories and quests.' },
  { img: logo5, title: 'Esports Ready', text: 'Competitive gameplay at scale.' },
  { img: logo6, title: 'Creative Studios', text: 'Innovation powered by talent.' },
  { img: logo7, title: 'testing & dev', text: 'Innovation powered by testing .' },
  { img: logo8, title: 'RAG', text: 'Innovation powered by Retreive .' },
]

export default function CardSection() {
  return (
<div className="container my-5">
  <div className="row g-4">
    {cards.map((card, index) => (
      <div className="col-12 col-md-6 col-lg-4" key={index}>
        <div className="card ui-card h-100">
          <div className="img-wrapper">
            <img src={card.img} alt={card.title} />
          </div>
          <div className="card-body text-center">
            <h5 className="card-title">{card.title}</h5>
            <p className="card-text">{card.text}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

  )
}
