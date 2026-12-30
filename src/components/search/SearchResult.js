import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { SearchContext } from '../../context/SearchContext';
import '../../style/search/SearchResult.css';

// 띄어쓰기와 대소문자는 무시하고 비교
const normalize = (text) => String(text || '').replace(/\s/g, '').toLowerCase();

function SearchResult() {
  const { keyword } = useContext(SearchContext);
  const navigate = useNavigate();
  const [movies, setMovies] = useState(null); // null = 불러오는 중
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    axios.get('https://port-0-cgvbackend-my8b1yyg6776612b.sel3.cloudtype.app/movie')
      .then((res) => setMovies(res.data))
      .catch((err) => {
        console.log(err);
        setFailed(true);
      });
  }, []);

  const word = normalize(keyword);
  const result = (movies || []).filter((movie) =>
    normalize(movie.movie_title).includes(word)
  );

  return (
    <section className='searchResult'>
      <h2>{word ? `'${keyword}' 검색 결과` : '전체 영화'}</h2>

      {failed && <p className='searchMessage'>영화 정보를 불러오지 못했습니다.</p>}
      {!failed && !movies && <p className='searchMessage'>불러오는 중입니다...</p>}
      {movies && result.length === 0 && (
        <p className='searchMessage'>검색 결과가 없습니다.</p>
      )}

      <ul className='searchGrid'>
        {result.map((movie) => (
          <li key={movie.no}>
            <img
              src={`${process.env.PUBLIC_URL}/images/movieposter/${movie.movie_poster}`}
              alt={movie.movie_title}
            />
            <h3>{movie.movie_title}</h3>
            <p>{movie.movie_genre} · {movie.movie_rating}</p>
            <button
              type='button'
              onClick={() => navigate('/tickets', { state: { movieNo: movie.no } })}
            >
              예매하기
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default SearchResult;
