import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

// 백엔드 서버 주소
const API_URL = 'https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app'

function MoviesOutput({ item, onRemove, on }) {
  const navigate = useNavigate()

  // 등급별 CSS 클래스 및 표시 글자
  const ratings = {
    '전체관람가': ['all', 'all'],
    '12세관람가': ['twelve', '12'],
    '15세관람가': ['fifteen', '15'],
    '19세관람가': ['nineteen', '19'],
    '청소년관람불가': ['nineteen', '19']
  }

  const [ageClass, ageLabel] =
    ratings[item.movie_rating?.replace(/\s/g, '')] || ['', '']

  // 포스터 이미지 경로
  const getPosterUrl = (poster) => {
    if (!poster) return ''

    // 이미 전체 URL이 저장되어 있는 경우
    if (poster.startsWith('http')) return poster

    // 백엔드 서버의 이미지 폴더에서 가져오기
    return `${API_URL}/images/movieposter/${poster}`
  }

  return (
    <>
      <li className='movieBlock'>

        {/* 영화 포스터 클릭 시 상세 페이지 이동 */}
        <Link to={`/movie/${item.no}`} className='moviePoster'>
          <img
            src={getPosterUrl(item.movie_poster)}
            alt={item.movie_title}
            onError={(e) => {
              e.target.onerror = null
              e.target.src = '/images/no-image.png'
            }}
          />
        </Link>

        {/* 영화 등급 및 제목 */}
        <div className="movieAgeTextWrap">
          <p className={`moviesAge ${ageClass}`}>
            {ageLabel}
          </p>

          <p className='moviesTitle'>
            {item.movie_title}
          </p>
        </div>

        {/* 영화 상영시간 및 예매 버튼 */}
        <div className="movieButtonWrap">

          <p className='moviesLike'>
            ♥{item.movie_runtime}
          </p>

          <input
            type="button"
            className='Reservebutton'
            value='예매하기'
            onClick={() => navigate('/tickets')}
          />

        </div>

        {/* 영화 삭제 버튼 */}
        <input
          type="button"
          className={`del_btn ${on ? 'on' : ''}`}
          value='X'
          onClick={() => onRemove(item.no)}
        />

      </li>
    </>
  )
}

export default MoviesOutput