
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import '../../style/main/MainContent.css';

const API_URL = 'https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app';

export default function MainContent() {
  const navigate = useNavigate();

  // 모바일 화면 확인
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);

  // 태블릿 및 모바일 포스터 클릭 상태
  const [activeMovie, setActiveMovie] = useState('');

  // 영화 데이터
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);

  // 영화 포스터 경로
  const getPosterPath = (poster) => {
    if (!poster) return '';

    if (poster.startsWith('http')) return poster;

    return `${API_URL}/images/movieposter/${poster}`;
  };

  // 이미지 오류 처리
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/images/no-image.png';
  };

  // 화면 크기 변경
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);

      // PC 화면으로 변경되면 클릭 상태 초기화
      if (window.innerWidth > 1024) {
        setActiveMovie('');
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 영화 목록 불러오기
  useEffect(() => {
    const getMovies = async () => {
      try {
        const response = await axios.get(`${API_URL}/movie`);

        // 상영 중인 영화 우선 표시
        const movies = Array.isArray(response.data)
          ? response.data
          : [];

        setMovieList(
          movies
            .filter((movie) => movie.movie_status === '상영중')
            .slice(0, 4)
        );

      } catch (error) {
        console.error('메인 영화 목록 조회 실패:', error);
      } finally {
        setLoading(false);
      }
    };

    getMovies();
  }, []);

  // 영화 포스터 클릭 함수
  const handleMovieClick = (id) => {
    setActiveMovie(activeMovie === id ? '' : id);
  };

  // 예매하기 버튼
  const handleReserve = () => {
    navigate('/tickets');
  };

  return (
    <>
      <section className='MainContent'>

        {/* 상단 블라인드 */}
        <div className='M_MC_blind'></div>

        <h2>메인콘텐츠 영역</h2>

        {/* 영화 포스터 영역 */}
        <div className='M_MC_MovieFrame'>

          <div className='M_MC_Swiper'>

            {loading ? (
              <p>영화 정보를 불러오는 중입니다.</p>
            ) : movieList.length === 0 ? (
              <p>현재 상영 중인 영화가 없습니다.</p>
            ) : (
              <Swiper
                key={isMobile ? 'mobile' : 'desktop'}
                modules={[Pagination]}

                slidesPerView={isMobile ? 1 : 4}
                spaceBetween={isMobile ? 10 : 20}

                pagination={
                  isMobile
                    ? { clickable: true }
                    : false
                }

                allowTouchMove={false}
                simulateTouch={false}
                loop={isMobile && movieList.length > 1}
              >

                {movieList.map((movie) => (
                  <SwiperSlide key={movie.no}>

                    {/* 포스터 */}
                    <div
                      className={`movieImg ${activeMovie === movie.no ? 'active' : ''}`}
                      onClick={() => handleMovieClick(movie.no)}
                    >

                      <img
                        src={getPosterPath(movie.movie_poster)}
                        alt={movie.movie_title}
                        onError={handleImageError}
                      />

                      {/* 포스터 설명 */}
                      <div className='movieOverlay'>
                        <p>{movie.movie_synopsis || movie.movie_title}</p>
                      </div>

                    </div>

                    {/* 영화 제목 */}
                    <h3>{movie.movie_title}</h3>

                    {/* 예매 버튼 */}
                    <button
                      type='button'
                      onClick={handleReserve}
                    >
                      예매하기
                    </button>

                  </SwiperSlide>
                ))}

              </Swiper>
            )}

          </div>

        </div>

        {/* 바로가기 버튼 */}
        <ul className='M_MC_QuickBtn'>

          <li>
            <Link to='/movies'>
              <span>▦</span>
              영화 더보기
            </Link>
          </li>

          <li>
            <Link to='/tickets'>
              <span>▦</span>
              빠른 예매
            </Link>
          </li>

        </ul>

      </section>
    </>
  );
}
