function Card(props)
    {

        return(
           <div className={`p-5 text-center grow ${props.bgColor}`}>
        <h1 className="font-bold">{props.title}</h1>
          <p>{props.subtitle}</p>
  </div>
        )
    }


    export default Card