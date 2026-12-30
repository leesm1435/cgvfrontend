
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../../style/movies/Movieinfo.css'

// 백엔드 서버 주소
const API_URL = 'https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app'

function Movieinfo() {
  // URL에서 영화 번호 가져오기
  const { no } = useParams()

  const navigate = useNavigate()

  // 영화 정보 저장
  const [movie, setMovie] = useState(null)

  // 로딩 상태
  const [loading, setLoading] = useState(true)

  // 에러 상태
  const [error, setError] = useState('')

  // 포스터 이미지 경로
  const getPosterUrl = (poster) => {
    if (!poster) return ''

    // 이미 전체 URL인 경우
    if (poster.startsWith('http')) return poster

    // 백엔드 이미지 폴더에서 가져오기
    return `${API_URL}/images/movieposter/${poster}`
  }

  // 영화 정보 가져오기
  useEffect(() => {
    setLoading(true)
    setError('')

    axios.get(`${API_URL}/movie/${no}`)
      .then(res => {
        setMovie(res.data.movie)
        setLoading(false)
      })
      .catch(err => {
        console.error('영화 정보 가져오기 실패:', err)
        setError('영화 정보를 불러오지 못했습니다.')
        setLoading(false)
      })
  }, [no])

  // 로딩 중
  if (loading) {
    return (
      <div className="movieInfoLoading">
        영화 정보를 불러오는 중입니다.
      </div>
    )
  }

  // 에러 발생
  if (error) {
    return (
      <div className="movieInfoError">
        {error}
      </div>
    )
  }

  // 영화 정보 없음
  if (!movie) {
    return (
      <div className="movieInfoError">
        등록된 영화가 없습니다.
      </div>
    )
  }

  return (
    <div className="movieInfoWrap">

      {/* 영화 포스터 및 기본 정보 */}
      <div className="movieInfoTop">

        {/* 영화 포스터 */}
        <div className="movieInfoPoster">
          <img
            src={getPosterUrl(movie.movie_poster)}
            alt={movie.movie_title}
            onError={(e) => {
              e.target.onerror = null
              e.target.src = '/images/no-image.png'
            }}
          />
        </div>

        {/* 영화 정보 */}
        <div className="movieInfoText">

          <h2>{movie.movie_title}</h2>

          {/* 영화 상세 정보 */}
          <ul>
            <li>
              <strong>감독</strong>
              <span>{movie.movie_director}</span>
            </li>

            <li>
              <strong>출연</strong>
              <span>{movie.movie_cast}</span>
            </li>

            <li>
              <strong>장르</strong>
              <span>{movie.movie_genre}</span>
            </li>

            <li>
              <strong>관람등급</strong>
              <span>{movie.movie_rating}</span>
            </li>

            <li>
              <strong>상영시간</strong>
              <span>{movie.movie_runtime}분</span>
            </li>

            <li>
              <strong>개봉일</strong>
              <span>
                {movie.movie_release
                  ? new Date(movie.movie_release).toLocaleDateString('sv-SE')
                  : ''}
              </span>
            </li>
          </ul>

          {/* 영화 줄거리 */}
          <div className="movieInfoSynopsis">
            <h3>줄거리</h3>
            <p>{movie.movie_synopsis}</p>
          </div>

          {/* 예매 및 뒤로가기 버튼 */}
          <div className="movieInfoButtonWrap">

            {/* 뒤로가기 버튼 */}
            <button
              type="button"
              className="movieInfoBack"
              onClick={() => navigate(-1)}
            >
              ← 뒤로가기
            </button>

            {/* 예매하기 버튼 */}
            <button
              type="button"
              className="movieInfoReserve"
              onClick={() => navigate('/tickets')}
            >
              예매하기
            </button>

          </div>

        </div>
      </div>

    </div>
  )
}

export default Movieinfo
