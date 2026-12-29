import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function MoviesOutput({item, onRemove, on}) {
  const navigate = useNavigate()
    // 등급별 [CSS 클래스, 표시 글자] (띄어쓰기는 무시하고 비교)
    const ratings = {
      '전체관람가': ['all', 'all'],
      '12세관람가': ['twelve', '12'],
      '15세관람가': ['fifteen', '15'],
      '19세관람가': ['nineteen', '19'],
      '청소년관람불가': ['nineteen', '19']
    }
    const [ageClass, ageLabel] = ratings[item.movie_rating?.replace(/\s/g, '')] || ['', '']

  
  return (
    <>
      <li className='movieBlock'>
        <div className='moviePoster'>
          <img src={`${process.env.PUBLIC_URL}/images/movieposter/${item.movie_poster}`} alt="" />
        </div>

        <div className="movieAgeTextWrap">
          <p className={`moviesAge ${ageClass}`}>{ageLabel}</p>
          <p className='moviesTitle'>{item.movie_title}</p>
        </div>
        <div className="movieButtonWrap">

        <p className='moviesLike'>♥{item.movie_runtime}</p>
        <input type="button" className='Reservebutton' value='예매하기' 
        onClick={()=>{navigate('/tickets')}}/>
        </div>
        <input type="button" className={`del_btn ${on ? 'on' : ''} `} value='X' onClick={()=>onRemove(item.no)} />
      </li>
    </>
  )
}

export default MoviesOutput