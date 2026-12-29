import { createContext, useState } from 'react';

// 검색어를 헤더(검색창)와 결과 화면이 같이 쓰는 상자
export const SearchContext = createContext();

export function SearchProvider({ children }) {
  const [keyword, setKeyword] = useState('');

  return (
    <SearchContext.Provider value={{ keyword, setKeyword }}>
      {children}
    </SearchContext.Provider>
  );
}
