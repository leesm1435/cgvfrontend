
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../style/admin/AdminMovieList.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

const API_URL = 'https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app';

function MovieList() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // 검색어 상태
  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');

  // 검색 버튼 클릭
  const handleSearch = () => {
    setKeyword(inputKeyword.trim());
  };

  // 엔터키 검색
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // 영화 제목 검색
  const filterData = data.filter((item) =>
    String(item.movie_title || '')
      .toLowerCase()
      .includes(keyword.toLowerCase())
  );

  // 영화 목록 불러오기
  const loadData = async () => {
    try {
      const res = await axios.get(`${API_URL}/movie`);
      setData(res.data);
    } catch (err) {
      console.error('영화 목록 조회 실패:', err);
    }
  };

  // 포스터 이미지 경로
  const getPosterUrl = (poster) => {
    if (!poster) return '';

    // 이미 전체 URL인 경우
    if (poster.startsWith('http')) {
      return poster;
    }

    // 백엔드 이미지 폴더에서 불러오기
    return `${API_URL}/images/movieposter/${poster}`;
  };

  // 이미지 로드 실패
  const handleImageError = (e) => {
    e.target.src = '/images/no-image.png';
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteData = (no) => {
    if (window.confirm('정말로 삭제하시겠습니까?')) {
      axios
        .delete(`https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app/movie/${no}`)
        .then(() => {
          alert('삭제되었습니다.');
          loadData();
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <>
      <section className="movie_list">
        <div className="wrap">

          {/* 검색 영역 */}
          <div className="search_wrap">
            <input
              type="search"
              placeholder="영화제목"
              className="movie_search"
              value={inputKeyword}
              onChange={(e) => setInputKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              type="button"
              className="search_button"
              onClick={handleSearch}
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
          </div>

          <Link
            to="/admin/moviemanage/add"
            className="plus_Movie"
          >
            신규 작품 등록
          </Link>
        </div>

        {/* 영화 목록 */}
        <ul className="admin-movie-list">
          {filterData.map((movie) => (
            <li key={movie.no} className="movie-card">

              <img
                src={getPosterUrl(movie.movie_poster)}
                alt={movie.movie_title}
                onError={handleImageError}
              />

              <button
                className="btn notice_update_btn"
                onClick={() =>
                  navigate(`/admin/moviemanage/update/${movie.no}`)
                }
              >
                수정
              </button>

              <button 
                className='btn notice_delete_btn'
                onClick={() => deleteData(movie.no)}
              >
                삭제
              </button>

            </li>
          ))}
        </ul>

      </section>
    </>
  );
}

export default MovieList;
