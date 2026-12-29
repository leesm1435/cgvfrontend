import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../style/admin/AdminMovieList.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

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
  const loadData = () => {
    axios
      .get('https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app/movie')
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  // 삭제
  const deleteData = (no) => {
    if (window.confirm('정말로 삭제하시겠습니까?')) {
      axios
        .delete(`https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app/notice/${no}`)
        .then(() => {
          alert('공지사항이 삭제되었습니다.');
          loadData();
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <>
      <section className='movie_list'>
        <div className='wrap'>

          {/* 검색 영역 */}
          <div className='search_wrap'>
            <input
              type="search"
              placeholder='영화제목'
              className='movie_search'
              value={inputKeyword}
              onChange={(e) => setInputKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              type='button'
              className='search_button'
              onClick={handleSearch}
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
          </div>

          <Link to="/admin/moviemanage/add" className='plus_Movie'>
            신규 작품 등록
          </Link>
        </div>

        <ul className="admin-movie-list">
          {
            filterData.map((movie) => (
              <li key={movie.no} className="movie-card">
                <img
                  src={`${process.env.PUBLIC_URL}/images/movieposter/${movie.movie_poster}`}
                  alt={movie.movie_title}
                />

                <button
                  className='btn notice_update_btn'
                  onClick={() => navigate(`/admin/moviemanage/update/${movie.no}`)}
                >
                  수정
                </button>

                &nbsp;

                <button 
                  className='btn notice_delete_btn'
                  onClick={() => deleteData(movie.no)}
                >
                  삭제
                </button>
              </li>
            ))
          }
        </ul>
      </section>
    </>
  );
}

export default MovieList;