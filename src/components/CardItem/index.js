import './index.css'

const CardItem = props => {
  const {cardDetails} = props
  const {title, description, imgUrl, className} = cardDetails

  return (
    <li className={`${className} technology-card-container`}>
      <h1 className="title">{title}</h1>
      <p className="paragraph">{description}</p>
      <div className="technology-image">
        <img src={imgUrl} alt={title} />
      </div>
    </li>
  )
}

export default CardItem
